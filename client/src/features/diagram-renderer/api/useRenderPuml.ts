import { useState, useCallback } from 'react';
import { apiUrl } from './constants';

interface RenderPumlResponse {
  svg: string;
}

interface UseRenderPumlResult {
  renderPuml: (source: string, diagramName: string) => Promise<string | null>;
  isRendering: boolean;
  renderError: boolean;
}

export function useRenderPuml(): UseRenderPumlResult {
  const [isRendering, setIsRendering] = useState(false);
  const [renderError, setRenderError] = useState(false);

  const renderPuml = useCallback(async (source: string, diagramName: string): Promise<string | null> => {
    try {
      setIsRendering(true);
      setRenderError(false);

      const response = await fetch(`${apiUrl}/render/${diagramName}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ source }),
      });

      if (!response.ok) {
        setRenderError(true);
        return null;
      }

      const data: RenderPumlResponse = await response.json();
      return data.svg;
    } catch (err) {
      setRenderError(true);
      return null;
    } finally {
      setIsRendering(false);
    }
  }, []);

  return { renderPuml, isRendering, renderError };
}
