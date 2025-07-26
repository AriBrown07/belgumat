// src/routes/AppRoutes.tsx
import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { Home } from '../pages/Home/Home';
import { Contact } from '../pages/ContactPage/Contact';
import { CertificatesGallery } from '../pages/Certificates/CertificatesGallery';
import NewsPage from '../pages/News/News';
import AboutUsPage from '../pages/About/About';


import { Application } from '../pages/Application/Application';
import { Grain } from "../pages/Application/Cereals/Cereals"
import { Potatoes } from "../pages/Application/Potato/Potatoes"
import { Legumes } from "../pages/Application/Legumes/Legumes"
import { Beet } from "../pages/Application/Beet/Beet"
import { Root_crops } from "../pages/Application/Root-crops/Root-crops"
import { Vegetables } from "../pages/Application/Vegetables/Vegetables"
import { Cabbage } from "../pages/Application/Cabbage/Cabbage"
import { Eggplants } from "../pages/Application/Eggplants/Eggplants"
import { Oniongarlic } from "../pages/Application/Onion-garlic/Onion-garlic"
import { Fruittrees } from "../pages/Application/Fruittrees/Fruittrees"
import { Grape } from "../pages/Application/Grape/Grape"
import { Melons } from "../pages/Application/Melons/Melons"
import { Strawberries } from "../pages/Application/Strawberries/Strawberries"
import { Berries } from "../pages/Application/Berries/Berries"
import Error404 from '../pages/Error/Error';


export const AppRoutes: React.FC = () => {
  return (
    <Routes>
     
      <Route path="/" element={<Home />} />
      <Route path="/certificates" element={<CertificatesGallery />} />
      <Route path="/сертификаты" element={<CertificatesGallery />} />
      <Route path='/contacts' element={<Contact />} />
      <Route path="/news" element={<NewsPage />} />
      <Route path="/about" element={<AboutUsPage />} />   
      <Route path="*" element={<Error404 />} />   

      <Route path='/application' element={<Application />} />
      <Route path='/рекомендации-по-применению' element={<Application />} />
      <Route path="/cereals" element={<Grain />} />
      <Route path="/potatoes" element={<Potatoes />} />
      <Route path="/legumes" element={<Legumes />} />
      <Route path="/beet" element={<Beet />} />
      <Route path="/rootcrops" element={<Root_crops />} />
      <Route path="/vegetables" element={<Vegetables />} />
      <Route path="/cabbage" element={<Cabbage />} />
      <Route path="/eggplants" element={<Eggplants />} />
      <Route path="/oniongarlic" element={<Oniongarlic />} />
      <Route path="/fruittrees" element={<Fruittrees />} />
      <Route path="/grape" element={<Grape />} />
      <Route path="/melons" element={<Melons />} />
      <Route path="/strawberries" element={<Strawberries />} />
      <Route path="/berries" element={<Berries />} />
    </Routes>
  );
};
