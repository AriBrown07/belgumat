import React from 'react';
import { Lightbulb, Sprout, Shield, HandHeart, Zap, Droplets, TrendingUp, Bug, Leaf, Apple } from 'lucide-react';
import '../styles/Benefits.scss';

const Benefits: React.FC = () => {
  const advantages = [
    {
      icon: Sprout,
      text: "improves seed germination, seedling quality, and cuttings survival",
      position: { top: '6%', left: '5%' }
    },
    {
      icon: Shield,
      text: "increases plant resistance to diseases",
      position: { top: '6%', right: '5%' }
    },
    {
      icon: HandHeart,
      text: "softens the stresses of seedlings during transplantation",
      position: { top: '26%', left: '5%' }
    },
    {
      icon: Zap,
      text: "promotes a more complete assimilation of mineral nutrition by plants",
      position: { top: '26%', right: '5%' }
    },
    {
      icon: Droplets,
      text: "strengthens the root system",
      position: { top: '46%', left: '5%' }
    },
    {
      icon: Leaf,
      text: "increases the drought and frost resistance of plants",
      position: { top: '46%', right: '5%' }
    },
    {
      icon: TrendingUp,
      text: "increases productivity by 15-40%",
      position: { top: '66%', left: '5%' }
    },
    {
      icon: Apple,
      text: "reduces the content of pesticides in fruits",
      position: { top: '66%', right: '5%' }
    },
    {
      icon: Bug,
      text: "it stimulates the immune system of plants",
      position: { bottom: '5%', left: '50%', transform: 'translateX(-50%)' }
    }
  ];

  return (
    <section className="advantages-section">
      <div className="advantages-header">
        <div className="advantages-header-content">
          <Lightbulb className="advantages-header-icon" />
          <h2 className="advantages-header-title">Potassium Humate «FC»</h2>
        </div>
      </div>
      
      <div className="advantages-container">
        <div className="advantages-background">
          {advantages.map((advantage, index) => (
            <div 
              key={index} 
              className="advantage-bubble"
              style={advantage.position}
            >
              <div className="advantage-icon">
                <advantage.icon />
              </div>
              <span className="advantage-text">{advantage.text}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export { Benefits };