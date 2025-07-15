import React from 'react';
import { MessageCircle } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section 
      className="hero"
      style={{
        backgroundImage: 'linear-gradient(rgba(0,0,0,0.4), rgba(0,0,0,0.4)), url("https://images.pexels.com/photos/416978/pexels-photo-416978.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1")'
      }}
    >
      <div className="container">
        <div className="hero__content">
          <div className="hero__subtitle">
            ООО «АРБЕЛЕЙ НК» предлагает
          </div>
          <h1 className="hero__title">
            ГУМАТ КАЛИЯ «ФК»
          </h1>
          <p className="hero__description">
            Концентрированное органическое удобрение,
            получаемое на основе торфа, для корневых и
            внекорневых подкормок растений.
          </p>
          <button className="hero__button">
            <MessageCircle />
            Получить консультацию
          </button>
        </div>
      </div>
    </section>
  );
};
export { Hero };