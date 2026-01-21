import { findDiagram } from './findDiagram';
import { isRootComponent } from './isRootComponent';

export function getParentDiagram(diagramName: string): string | null {
  if (isRootComponent(diagramName)) {
    return null;
  }

  const fullPath = findDiagram(diagramName);

  if (!fullPath) {
    return null;
  }

  const parts = fullPath.split('/');

  if (parts.length < 2) {
    return 'diagram';
  }

  parts.pop();
  parts.pop();

  const parentName = parts[parts.length - 1];

  return parentName || 'diagram';
}
