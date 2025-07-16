import React from 'react';
import { Container } from "@mui/material";
import { Header } from './components/Home/Header';
import { Hero } from './components/Home/Hero';
import { Uniqueness } from './components/Home/Uniqueness';
import { Universality } from './components/Home/Universality';
import { Benefits } from './components/Home/Benefits';
import { Advantages } from './components/Home/Advantages';
import EconomicEffect from './components/Home/EconomicEffect';
import Footer from './components/Home/Footer';

const App: React.FC = () => {
  return (
    <>
      <Container maxWidth={false} disableGutters>

        <Header />
        <Hero />
        <Uniqueness />
        <Universality />
        <Benefits />
        <Advantages />
        <EconomicEffect />
        <Footer />


      </Container>
    </>
  );
}

export { App };