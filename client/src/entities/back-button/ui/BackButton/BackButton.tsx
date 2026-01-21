import React from 'react';
import { useNavigate } from 'react-router-dom';

import { BackButtonProps } from './BackButton.types';

import './BackButton.css';

export const BackButton: React.FC<BackButtonProps> = ({ diagramName }) => {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate(`/${diagramName}`);
  };

  return (
    <button className="back-button" onClick={handleClick}>
      ← Back
    </button>
  );
};
