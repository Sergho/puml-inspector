import { Request, Response } from 'express';
import fs from 'fs';
import path from 'path';
import { config } from '../../config';
import { ErrorResponse } from '../../types';
import { findDiagram } from '../../utils/findDiagram';
import { getParentDiagram } from '../../utils/getParentDiagram';
import { renderPumlToSvg } from '../../utils/renderPumlToSvg';
import {
  RenderDiagramParams,
  RenderDiagramResponse,
  ParentDiagramParams,
  ParentDiagramResponse,
  PumlSourceParams,
  PumlSourceResponse,
  RenderPumlBody,
  RenderPumlResponse,
  SavePumlSourceParams,
  SavePumlSourceBody,
  SavePumlSourceResponse,
} from './types';

export class DiagramController {
  async renderDiagram(
    req: Request<RenderDiagramParams>,
    res: Response<RenderDiagramResponse | ErrorResponse>,
  ): Promise<void> {
    const { diagramName } = req.params;

    if (!diagramName) {
      res.status(400).json({ error: '"diagramName" is required' });
      return;
    }

    const diagramPath = findDiagram(diagramName);

    if (!diagramPath) {
      res.status(404).json({ error: 'Diagram not found' });
      return;
    }

    const svgPath = path.join(config.renderDir, `${diagramPath}.svg`);

    if (fs.existsSync(svgPath)) {
      try {
        const svgContent = fs.readFileSync(svgPath, 'utf-8');
        res.json({ svg: svgContent });
        return;
      } catch {
        res.status(500).json({ error: 'Failed to read diagram file' });
        return;
      }
    }

    const pumlPath = path.join(config.diagramDir, `${diagramPath}.puml`);

    try {
      const source = fs.readFileSync(pumlPath, 'utf-8');
      const svg = await renderPumlToSvg(source, diagramName);

      const svgDir = path.dirname(svgPath);
      if (!fs.existsSync(svgDir)) {
        fs.mkdirSync(svgDir, { recursive: true });
      }

      fs.writeFileSync(svgPath, svg, 'utf-8');
      res.json({ svg });
    } catch (error) {
      res.status(500).json({ error: 'Failed to render diagram' });
    }
  }

  getParent(req: Request<ParentDiagramParams>, res: Response<ParentDiagramResponse | ErrorResponse>): void {
    const { diagramName } = req.params;

    if (!diagramName) {
      res.status(400).json({ error: '"diagramName" is required' });
      return;
    }

    const diagramPath = findDiagram(diagramName);

    if (!diagramPath) {
      res.status(404).json({ error: 'Diagram not found' });
      return;
    }

    const parent = getParentDiagram(diagramName);
    res.json({ parent });
  }

  getPumlSource(req: Request<PumlSourceParams>, res: Response<PumlSourceResponse | ErrorResponse>): void {
    const { diagramName } = req.params;

    if (!diagramName) {
      res.status(400).json({ error: '"diagramName" is required' });
      return;
    }

    const diagramPath = findDiagram(diagramName);

    if (!diagramPath) {
      res.status(404).json({ error: 'Diagram not found' });
      return;
    }

    const pumlPath = path.join(config.diagramDir, `${diagramPath}.puml`);

    try {
      const source = fs.readFileSync(pumlPath, 'utf-8');
      res.json({ source });
    } catch {
      res.status(500).json({ error: 'Failed to read PUML file' });
    }
  }

  async savePumlSource(
    req: Request<SavePumlSourceParams, {}, SavePumlSourceBody>,
    res: Response<SavePumlSourceResponse | ErrorResponse>,
  ): Promise<void> {
    const { diagramName } = req.params;
    const { source } = req.body;

    if (!diagramName) {
      res.status(400).json({ error: '"diagramName" is required' });
      return;
    }

    if (source === undefined) {
      res.status(400).json({ error: '"source" is required' });
      return;
    }

    const diagramPath = findDiagram(diagramName);

    if (!diagramPath) {
      res.status(404).json({ error: 'Diagram not found' });
      return;
    }

    const pumlPath = path.join(config.diagramDir, `${diagramPath}.puml`);

    try {
      fs.writeFileSync(pumlPath, source, 'utf-8');

      const svg = await renderPumlToSvg(source, diagramName);
      const svgPath = path.join(config.renderDir, `${diagramPath}.svg`);
      const svgDir = path.dirname(svgPath);

      if (!fs.existsSync(svgDir)) {
        fs.mkdirSync(svgDir, { recursive: true });
      }

      fs.writeFileSync(svgPath, svg, 'utf-8');

      res.json({ success: true });
    } catch (error) {
      console.error('Error saving PUML:', error);
      console.error('Diagram name:', diagramName);
      console.error('Diagram path:', diagramPath);
      console.error('PUML path:', pumlPath);
      res.status(500).json({ error: 'Failed to save PUML file' });
    }
  }
}
