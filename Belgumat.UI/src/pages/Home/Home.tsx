import React from 'react';

import { Hero } from './components/Hero';
import { Uniqueness } from './components/Uniqueness';
import { Universality } from './components/Universality';
import { Benefits } from './components/Benefits';
import { Advantages } from './components/Advantages';
import { EconomicEffect } from './components/EconomicEffect';


const Home: React.FC = () => {
    return (

        <>
            <title>Главная - ГУМАТ КАЛИЯ «ФК»</title>
            <Hero />
            <Uniqueness />
            <Universality />
            <Benefits />
            <Advantages />
            <EconomicEffect />
             
            
        </>

    );
}

export { Home };