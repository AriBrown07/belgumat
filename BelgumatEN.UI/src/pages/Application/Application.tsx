import React from 'react';



import { Grain } from './Cereals/Cereals';
import { Potatoes } from './Potato/Potatoes';
import { Legumes } from './Legumes/Legumes';
import { Beet } from './Beet/Beet';
import { Root_crops } from './Root-crops/Root-crops';
import { Vegetables } from './Vegetables/Vegetables';
import { Cabbage } from './Cabbage/Cabbage';
import { Eggplants } from './Eggplants/Eggplants';
import { Oniongarlic } from './Onion-garlic/Onion-garlic';
import { Fruittrees } from './Fruittrees/Fruittrees';
import { Grape } from './Grape/Grape';
import { Melons } from './Melons/Melons';
import { Strawberries } from './Strawberries/Strawberries';
import { Berries } from './Berries/Berries';


const Application: React.FC = () => {
    return (

        <>
        
           <title>Recommendations for use - POTASSIUM HUMATE "FC"</title>
            <Grain />
            <Potatoes />
            <Legumes />
            <Beet />
            <Root_crops />
            <Vegetables />
            <Cabbage />
            <Eggplants />
            <Oniongarlic />
            <Fruittrees />
            <Grape />
            <Melons />
            <Strawberries />
            <Berries />
             

        </>

    );
}

export { Application };