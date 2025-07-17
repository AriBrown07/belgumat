import React from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Uniqueness } from './components/Uniqueness';
import { Universality } from './components/Universality';
import { Benefits } from './components/Benefits';
import { Advantages } from './components/Advantages';
import EconomicEffect from './components/EconomicEffect';
import Footer from './components/Footer';

const Home: React.FC = () => {
    return (

        <div>

            <Header />
            <Hero />
            <Uniqueness />
            <Universality />
            <Benefits />
            <Advantages />
            <EconomicEffect />
            <Footer />
            
        </div>

    );
}

export { Home };