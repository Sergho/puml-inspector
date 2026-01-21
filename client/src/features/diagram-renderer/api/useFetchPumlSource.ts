import { useState, useEffect } from 'react';
import { apiUrl } from './constants';

interface PumlSourceResponse {
  source: string;
}

interface UseFetchPumlSourceResult {
  source: string;
  isLoading: boolean;
  isError: boolean;
}

export function useFetchPumlSource(diagramName: string): UseFetchPumlSourceResult {
  const [source, setSource] = useState<string>('');
  const [isLoading, setIsLoading] = useState(true);
  const [isError, setIsError] = useState(false);

  useEffect(() => {
    let cancelled = false;

    async function fetchSource() {
      try {
        setIsLoading(true);
        setIsError(false);

        const response = await fetch(`${apiUrl}/source/${diagramName}`);

        if (!response.ok) {
          setIsError(true);
          return;
        }

        const data: PumlSourceResponse = await response.json();

        if (!cancelled) {
          setSource(data.source);
        }
      } catch (err) {
        if (!cancelled) setIsError(true);
      } finally {
        if (!cancelled) setIsLoading(false);
      }
    }

    fetchSource();

    return () => {
      cancelled = true;
    };
  }, [diagramName]);

  return { source, isLoading, isError };
}
