import React, { useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSvgTransform } from '../../lib/hooks/useSvgTransform';
import { useDragAndDrop } from '../../lib/hooks/useDragAndDrop';
import { findComponentName } from '../../lib/utils/svgNavigation';
import { SvgViewerProps } from './SvgViewer.types';
import './SvgViewer.css';

export const SvgViewer: React.FC<SvgViewerProps> = ({ svgContent, className = '' }) => {
  const navigate = useNavigate();
  const containerRef = useRef<HTMLDivElement>(null);
  const svgContainerRef = useRef<HTMLDivElement>(null);

  const { transform, setTransform, lastTransformRef } = useSvgTransform(containerRef, svgContainerRef, svgContent);

  const { isDragging, hasDraggedRef, handleMouseDown, handleMouseMove, handleMouseUp } = useDragAndDrop(
    setTransform,
    lastTransformRef,
  );

  const handleContainerClick = (e: React.MouseEvent) => {
    if (hasDraggedRef.current) {
      hasDraggedRef.current = false;
      return;
    }

    const componentName = findComponentName(e.target as Element);
    if (componentName) {
      navigate(`/${componentName}`);
    }
  };

  return (
    <div className={`svg-viewer ${className}`}>
      <div
        ref={containerRef}
        className={`svg-viewer-container ${isDragging ? 'dragging' : ''}`}
        onClick={handleContainerClick}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={() => handleMouseUp(transform)}
        onMouseLeave={() => handleMouseUp(transform)}
        onTouchStart={handleMouseDown}
        onTouchMove={handleMouseMove}
        onTouchEnd={() => handleMouseUp(transform)}
      >
        {svgContent && (
          <div
            ref={svgContainerRef}
            className="svg-content"
            style={{
              transform: `translate(${transform.x}px, ${transform.y}px) scale(${transform.scale})`,
            }}
            dangerouslySetInnerHTML={{ __html: svgContent }}
          />
        )}
      </div>
    </div>
  );
};
