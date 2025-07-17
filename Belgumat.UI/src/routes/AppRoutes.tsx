// src/routes/AppRoutes.tsx
import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { Home } from '../pages/Home/Home';
import { Hero } from "../pages/Home/components/Hero"


export const AppRoutes: React.FC = () => {
  return (
    <Routes>
     
      <Route path="/" element={<Home />} />
      <Route path="/hero" element={<Hero />} />


    </Routes>
  );
};
