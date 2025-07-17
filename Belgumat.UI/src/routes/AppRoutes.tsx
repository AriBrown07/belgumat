// src/routes/AppRoutes.tsx
import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { Home } from '../pages/Home/Home';
import { Potato } from "../pages/Application/Potato"


export const AppRoutes: React.FC = () => {
  return (
    <Routes>
     
      <Route path="/" element={<Home />} />
      <Route path="/potatoes" element={<Potato />} />

    </Routes>
  );
};
