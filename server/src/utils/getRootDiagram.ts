import fs from 'fs';
import path from 'path';
import { config } from '../config';

const rootDiagramName = 'diagram';

export function getRootDiagram(): string | null {
  const { diagramDir } = config;
  const diagramPath = path.join(diagramDir, `${rootDiagramName}.puml`);

  return fs.existsSync(diagramPath) ? rootDiagramName : null;
}
