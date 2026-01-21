import React from 'react';
import { useNavigate } from 'react-router-dom';

import './DiagramError.css';

export const DiagramError: React.FC = () => {
  const navigate = useNavigate();

  const handleGoHome = () => {
    navigate('/');
  };

  return (
    <div className="diagram-error">
      <div className="diagram-error__content">
        <h2 className="diagram-error__title">Failed to load diagram</h2>
        <p className="diagram-error__text">The requested diagram could not be found or loaded.</p>
        <button className="diagram-error__button" onClick={handleGoHome}>
          Go to Root Diagram
        </button>
      </div>
    </div>
  );
};
