import { useState, useRef, RefObject, useEffect } from 'react';
import { Transform } from '../../model/types';
import { MIN_SCALE, MAX_SCALE, ZOOM_SENSITIVITY } from '../../config/constants';

export function useSvgTransform(
  containerRef: RefObject<HTMLDivElement | null>,
  svgContainerRef: RefObject<HTMLDivElement | null>,
  svg: string,
) {
  const [transform, setTransform] = useState<Transform>({ x: 0, y: 0, scale: 1 });
  const lastTransformRef = useRef<Transform>({ x: 0, y: 0, scale: 1 });

  useEffect(() => {
    if (!svg || !containerRef.current || !svgContainerRef.current) return;

    const container = containerRef.current;
    const svgContainer = svgContainerRef.current;
    const svgElement = svgContainer.querySelector('svg');

    if (!svgElement) return;

    const containerRect = container.getBoundingClientRect();
    const svgRect = svgElement.getBoundingClientRect();

    const scaleX = containerRect.width / svgRect.width;
    const scaleY = containerRect.height / svgRect.height;
    const optimalScale = Math.min(scaleX, scaleY, MAX_SCALE);

    const scaledWidth = svgRect.width * optimalScale;
    const scaledHeight = svgRect.height * optimalScale;

    const centerX = (containerRect.width - scaledWidth) / 2;
    const centerY = (containerRect.height - scaledHeight) / 2;

    const newTransform = { x: centerX, y: centerY, scale: optimalScale };
    setTransform(newTransform);
    lastTransformRef.current = newTransform;
  }, [svg, containerRef, svgContainerRef]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const handleWheel = (e: WheelEvent) => {
      e.preventDefault();

      const rect = container.getBoundingClientRect();
      const mouseX = e.clientX - rect.left;
      const mouseY = e.clientY - rect.top;

      const delta = e.ctrlKey ? -e.deltaY : -e.deltaY;
      const scaleFactor = 1 + delta * ZOOM_SENSITIVITY;

      setTransform(prev => {
        const newScale = Math.min(Math.max(MIN_SCALE, prev.scale * scaleFactor), MAX_SCALE);
        const scaleChange = newScale / prev.scale;

        const newX = mouseX - (mouseX - prev.x) * scaleChange;
        const newY = mouseY - (mouseY - prev.y) * scaleChange;

        const newTransform = { x: newX, y: newY, scale: newScale };
        lastTransformRef.current = newTransform;
        return newTransform;
      });
    };

    container.addEventListener('wheel', handleWheel, { passive: false });
    return () => container.removeEventListener('wheel', handleWheel);
  }, [containerRef]);

  return { transform, setTransform, lastTransformRef };
}
