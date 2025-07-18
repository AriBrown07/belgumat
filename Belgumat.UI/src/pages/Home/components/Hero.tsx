import React from 'react';
import "../styles/Hero.scss"

const Hero: React.FC = () => {
  return (
    <section className="hero">
      <div className="container">
        <div className="hero__content">
          <div className="hero__subtitle">
            ООО «АРЕПЕЙ НК» предлагает
          </div>
          <h1 className="hero__title">
            ГУМАТ КАЛИЯ «ФК»
          </h1>
          <p className="hero__description">
            Концентрированное органическое удобрение,
            получаемое на основе торфа, для корневых и
            внекорневых подкормок растений.
          </p>
        </div>
      </div>
    </section>
  );
};
export { Hero };