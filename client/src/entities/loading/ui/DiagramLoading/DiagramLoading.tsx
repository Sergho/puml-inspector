import React from 'react';
import './DiagramLoading.css';

export const DiagramLoading: React.FC = () => {
  return (
    <div className="diagram-loading">
      <div className="diagram-loading__spinner" />
      <p className="diagram-loading__text">Loading diagram...</p>
    </div>
  );
};
