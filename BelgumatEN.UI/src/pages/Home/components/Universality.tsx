import React from 'react';
import '../styles/Universality.scss';

const Universality: React.FC = () => {
  return (
    <section className="universality">
      <div className="container">


        <div className="universality__content">
          <h2 className="universality__title">
            Universality
          </h2>

          <div className="universality__info">
            <p>
              FC potassium humate is suitable for all types of crops and
              ornamental plants — from pre-sowing seed treatment to leaf dressing and
              the root system at all stages of plant development.
            </p>

            <p>
              The drug can be used both outdoors and in a protected area.:
              in greenhouses, greenhouses, greenhouses, as well as in the cultivation of ornamental plants.
              It can be used in all areas of crop production and horticulture, including the southern regions.
            </p>

            <p>
              This preparation contains: humic acids – not less than 80 g / l,
              fulvic acids – at least 20 g /l, potassium – 8 g / l, pH – 8-10,
              as well as other micro- and macronutrients.
            </p>
          </div>

          <div className="universality__features">
            <div className="universality__feature universality__feature--crops">
              <h3 className="title">
                🌾 For all cultures
              </h3>
              <p className="description">
                Universal application for vegetable, fruit, grain and ornamental crops
              </p>
            </div>

            <div className="universality__feature universality__feature--conditions">
              <h3 className="title">
                🏡 Any conditions
              </h3>
              <p className="description">
                It works effectively in open and protected ground, greenhouses and greenhouses.
              </p>
            </div>
          </div>
        </div>

        <div className="universality__fruits">
          <img src="/image 7.png" alt="Fruit 0" className="universality__fruit" />
          <img src="/image 5.png" alt="Fruit 1" className="universality__fruit" />
          <img src="/image 6.png" alt="Fruit 2" className="universality__fruit" />
          <img src="/image 9.png" alt="Fruit 3" className="universality__fruit" />
          <img src="/image 11.png" alt="Fruit 4" className="universality__fruit" />
          <img src="/image 13.png" alt="Fruit 5" className="universality__fruit" />
        </div>
      </div>
    </section>
  );
};

export { Universality };