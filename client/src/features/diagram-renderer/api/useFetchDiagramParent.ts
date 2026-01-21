import { useState, useEffect } from 'react';
import { apiUrl } from './constants';

interface DiagramParentResponse {
  parent: string | null;
}

interface UseFetchDiagramParentResult {
  parent: string | null;
  isLoading: boolean;
  isError: boolean;
}

export function useFetchDiagramParent(diagramName: string): UseFetchDiagramParentResult {
  const [parent, setParent] = useState<string | null>('');
  const [isLoading, setIsLoading] = useState(false);
  const [isError, setIsError] = useState(false);

  useEffect(() => {
    let cancelled = false;

    async function fetchParent() {
      try {
        setIsLoading(true);
        setIsError(false);

        const response = await fetch(`${apiUrl}/parent/${diagramName}`);

        if (!response.ok) {
          setIsError(true);
          return;
        }

        const data: DiagramParentResponse = await response.json();

        if (!cancelled) {
          setParent(data.parent);
        }
      } catch (err) {
        if (!cancelled) setIsError(true);
      } finally {
        if (!cancelled) setIsLoading(false);
      }
    }

    fetchParent();

    return () => {
      cancelled = true;
    };
  }, [diagramName]);

  return { parent, isLoading, isError };
}
