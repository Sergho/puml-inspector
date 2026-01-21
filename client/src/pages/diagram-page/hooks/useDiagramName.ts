import { useLocation } from 'react-router-dom';

export function useDiagramName(): string {
  const location = useLocation();

  return location.pathname === '/' ? 'diagram' : location.pathname.substring(1);
}
