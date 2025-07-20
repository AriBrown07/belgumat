import React from 'react';
import { Header } from './components/Header';
import { Navbar } from "../../components/Navbar/Navbar";
import { Hero } from './components/Hero';
import { Uniqueness } from './components/Uniqueness';
import { Universality } from './components/Universality';
import { Benefits } from './components/Benefits';
import { Advantages } from './components/Advantages';
import { EconomicEffect } from './components/EconomicEffect';
import { Footer } from '../../components/Footer/Footer';

const Home: React.FC = () => {
    return (

        <>
            <Header />
            <Hero />
            <Uniqueness />
            <Universality />
            <Benefits />
            <div className='bordHome'></div>
            <Advantages />
            <EconomicEffect />
            <Footer />
            
        </>

    );
}

export { Home };