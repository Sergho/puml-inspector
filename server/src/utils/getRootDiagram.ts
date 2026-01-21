import fs from 'fs';
import path from 'path';
import { config } from '../config';

const rootDiagramName = 'diagram';

export function getRootDiagram(): string | null {
  const { renderDir } = config;
  const diagramPath = path.join(renderDir, `${rootDiagramName}.svg`);

  return fs.existsSync(diagramPath) ? rootDiagramName : null;
}
