import React from 'react';
import { SvgViewer } from '@entities/svg';
import { DiagramError } from '@entities/error';
import { DiagramLoading } from '@entities/loading';

import { useFetchDiagramSvg } from '../../api';
import { DiagramRendererProps } from './DiagramRenderer.types';

export const DiagramRenderer: React.FC<DiagramRendererProps> = ({ diagramName }) => {
  const { svg, isLoading, isError } = useFetchDiagramSvg(diagramName);

  if (isLoading) {
    return <DiagramLoading />;
  }

  if (isError) {
    return <DiagramError />;
  }

  return <SvgViewer svgContent={svg} />;
};
