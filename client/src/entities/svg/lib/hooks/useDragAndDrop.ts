import { useState, useRef } from 'react';
import { Point, Transform } from '../../model/types';
import { DRAG_THRESHOLD } from '../../config/constants';

export function useDragAndDrop(
  setTransform: React.Dispatch<React.SetStateAction<Transform>>,
  lastTransformRef: React.MutableRefObject<Transform>,
) {
  const [isDragging, setIsDragging] = useState(false);
  const dragStartRef = useRef<Point | null>(null);
  const hasDraggedRef = useRef<boolean>(false);

  const getClientPosition = (e: React.MouseEvent | React.TouchEvent): Point => {
    if ('touches' in e) {
      return { x: e.touches[0].clientX, y: e.touches[0].clientY };
    }
    return { x: e.clientX, y: e.clientY };
  };

  const handleMouseDown = (e: React.MouseEvent | React.TouchEvent) => {
    const pos = getClientPosition(e);
    dragStartRef.current = pos;
    hasDraggedRef.current = false;
  };

  const handleMouseMove = (e: React.MouseEvent | React.TouchEvent) => {
    if (!dragStartRef.current) return;

    const pos = getClientPosition(e);
    const deltaX = pos.x - dragStartRef.current.x;
    const deltaY = pos.y - dragStartRef.current.y;

    const distance = Math.sqrt(deltaX * deltaX + deltaY * deltaY);

    if (distance > DRAG_THRESHOLD) {
      if (!isDragging) setIsDragging(true);
      hasDraggedRef.current = true;

      setTransform(prev => ({
        ...prev,
        x: lastTransformRef.current.x + deltaX,
        y: lastTransformRef.current.y + deltaY,
      }));
    }
  };

  const handleMouseUp = (transform: Transform) => {
    if (isDragging) {
      lastTransformRef.current = transform;
      setIsDragging(false);
    }
    dragStartRef.current = null;
  };

  return {
    isDragging,
    hasDraggedRef,
    handleMouseDown,
    handleMouseMove,
    handleMouseUp,
  };
}
