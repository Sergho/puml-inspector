import { EventEmitter } from 'events';
import { DiagramEvent } from './types';

class DiagramEventEmitter extends EventEmitter {
  emitDiagramUpdate(diagramName: string): void {
    this.emit('diagram', { diagramName });
  }

  onDiagramUpdate(listener: (event: DiagramEvent) => void): void {
    this.on('diagram', listener);
  }
}

export const diagramEvents = new DiagramEventEmitter();
