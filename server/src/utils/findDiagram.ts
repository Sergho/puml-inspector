import fs from 'fs';
import path from 'path';
import { config } from '../config';
import { getRootDiagram } from './getRootDiagram';
import { isRootComponent } from './isRootComponent';

export function findDiagram(diagramName: string): string | null {
  if (isRootComponent(diagramName)) {
    return getRootDiagram();
  }

  const diagramDir = config.diagramDir;
  const searchPattern = `${diagramName}/${diagramName}.puml`;
  return searchRecursive(diagramDir, searchPattern, diagramDir);
}

function searchRecursive(dir: string, searchPattern: string, baseDir: string): string | null {
  try {
    const entries = fs.readdirSync(dir, { withFileTypes: true });

    for (const entry of entries) {
      const fullPath = path.join(dir, entry.name);

      if (entry.isDirectory()) {
        const result = searchRecursive(fullPath, searchPattern, baseDir);
        if (result) return result;
      } else if (entry.isFile() && fullPath.endsWith(searchPattern)) {
        return path.relative(baseDir, fullPath).replace('.puml', '');
      }
    }
  } catch {
    return null;
  }

  return null;
}
