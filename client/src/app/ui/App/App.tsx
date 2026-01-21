import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { DiagramPage } from '@pages/diagram-page';

export const App: React.FC = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="*" element={<DiagramPage />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
