import React, { useState, useCallback, useEffect, useRef } from 'react';
import { CodeEditor } from '@/entities/code-editor';
import { BackButton } from '@/entities/back-button';
import { DiagramRenderer } from '@features/diagram-renderer';
import { useFetchPumlSource, useSavePumlSource, useFetchDiagramParent } from '@features/diagram-renderer/api';
import { DiagramLoading } from '@/entities/loading';
import { DiagramError } from '@/entities/error';
import { EditorViewerProps } from './EditorViewer.types';
import './EditorViewer.css';

const DEBOUNCE_DELAY = 400;

export const EditorViewer: React.FC<EditorViewerProps> = ({ diagramName }) => {
  const { source: initialSource, isLoading, isError } = useFetchPumlSource(diagramName);
  const { parent } = useFetchDiagramParent(diagramName);
  const { savePumlSource, isSaving } = useSavePumlSource();
  const [source, setSource] = useState<string>('');
  const [renderKey, setRenderKey] = useState<number>(Date.now());
  const debounceTimerRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (initialSource) {
      setSource(initialSource);
    }
  }, [initialSource]);

  const handleSourceChange = useCallback(
    (newSource: string) => {
      setSource(newSource);

      if (debounceTimerRef.current) {
        clearTimeout(debounceTimerRef.current);
      }

      debounceTimerRef.current = setTimeout(() => {
        savePumlSource(newSource, diagramName).then(success => {
          if (success) {
            setRenderKey(Date.now());
          }
        });
      }, DEBOUNCE_DELAY);
    },
    [diagramName, savePumlSource],
  );

  useEffect(() => {
    return () => {
      if (debounceTimerRef.current) {
        clearTimeout(debounceTimerRef.current);
      }
    };
  }, []);

  if (isLoading) {
    return <DiagramLoading />;
  }

  if (isError) {
    return <DiagramError />;
  }

  return (
    <div className="editor-viewer">
      <div className="editor-viewer__editor">
        <CodeEditor value={source} onChange={handleSourceChange} />
      </div>
      <div className="editor-viewer__preview">
        {parent && <BackButton diagramName={parent} />}
        {isSaving ? (
          <DiagramLoading />
        ) : (
          <DiagramRenderer key={`${diagramName}-${renderKey}`} diagramName={diagramName} />
        )}
      </div>
    </div>
  );
};
