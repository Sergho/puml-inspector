import path from 'path';
import { ServerConfig } from './types';

const baseDir = path.join(__dirname, '../..');
const diagramDir = process.env.DIAGRAM_DIR
  ? path.join(baseDir, process.env.DIAGRAM_DIR)
  : path.join(baseDir, '../diagram');

export const config: ServerConfig = {
  port: parseInt(process.env.PORT || '3001', 10),
  renderDir: path.join(baseDir, 'render'),
  diagramDir,
};
