import { useState, useCallback } from 'react';
import { apiUrl } from './constants';

interface SavePumlSourceResponse {
  success: boolean;
}

interface UseSavePumlSourceResult {
  savePumlSource: (source: string, diagramName: string) => Promise<boolean>;
  isSaving: boolean;
  saveError: boolean;
}

export function useSavePumlSource(): UseSavePumlSourceResult {
  const [isSaving, setIsSaving] = useState(false);
  const [saveError, setSaveError] = useState(false);

  const savePumlSource = useCallback(async (source: string, diagramName: string): Promise<boolean> => {
    try {
      setIsSaving(true);
      setSaveError(false);

      const response = await fetch(`${apiUrl}/source/${diagramName}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ source }),
      });

      if (!response.ok) {
        setSaveError(true);
        return false;
      }

      const data: SavePumlSourceResponse = await response.json();
      return data.success;
    } catch (err) {
      setSaveError(true);
      return false;
    } finally {
      setIsSaving(false);
    }
  }, []);

  return { savePumlSource, isSaving, saveError };
}
