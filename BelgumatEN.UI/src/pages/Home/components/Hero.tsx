import React from 'react';
import "../styles/Hero.scss"

const Hero: React.FC = () => {
  return (
    <section className="hero">
      <div className="container">
        <div className="hero__content">
          <div className="hero__subtitle">
            «AREPEY NK» LLC offers
          </div>
          <h1 className="hero__title">
            POTASSIUM HUMATE "FC"
          </h1>
          <p className="hero__description">
            Concentrated organic fertilizer obtained from peat for root and foliar feeding of plants.
          </p>
        </div>
      </div>
    </section>
  );
};
export { Hero };