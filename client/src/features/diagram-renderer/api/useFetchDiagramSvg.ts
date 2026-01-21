import { useState, useEffect } from 'react';
import { apiUrl } from './constants';

interface DiagramSvgResponse {
  svg: string;
}

interface UseFetchDiagramSvgResult {
  svg: string;
  isLoading: boolean;
  isError: boolean;
}

export function useFetchDiagramSvg(diagramName: string): UseFetchDiagramSvgResult {
  const [svg, setSvg] = useState<string>('');
  const [isLoading, setIsLoading] = useState(true);
  const [isError, setIsError] = useState(false);

  useEffect(() => {
    let cancelled = false;

    async function fetchSvg() {
      try {
        setIsLoading(true);
        setIsError(false);

        const response = await fetch(`${apiUrl}/render/${diagramName}`);

        if (!response.ok) {
          setIsError(true);
          return;
        }

        const data: DiagramSvgResponse = await response.json();

        if (!cancelled) {
          setSvg(data.svg);
        }
      } catch (err) {
        if (!cancelled) setIsError(true);
      } finally {
        if (!cancelled) setIsLoading(false);
      }
    }

    fetchSvg();

    return () => {
      cancelled = true;
    };
  }, [diagramName]);

  return { svg, isLoading, isError };
}
