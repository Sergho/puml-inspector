import React from 'react';

import { EditorViewer } from '@widgets/editor-viewer';

import { useDiagramName } from '../../hooks';

import './DiagramPage.css';

export const DiagramPage: React.FC = () => {
  const diagramName = useDiagramName();

  return (
    <div className="diagram-page">
      <EditorViewer diagramName={diagramName} />
    </div>
  );
};
