import React from 'react';
import { Star, Users, Award, ShieldPlus } from 'lucide-react';
import '../styles/Advantages.scss';

const Advantages: React.FC = () => {
  const advantages = [
    {
      icon: <Star />,
      title: "Environmentally Friendly",
      description: "Made from natural components without harmful chemical additives"
    },
    {
      icon: <Users />,
      title: "Increases Yield",
      description: "Scientifically proven to increase yield by 15–40% without harming the ecosystem"
    },
    {
      icon: <Award />,
      title: "Compatible with Other Fertilizers",
      description: "Easily integrates with conventional agricultural practices"
    },
    {
      icon: <ShieldPlus />,
      title: "Strengthens the Plant",
      description: "Enhances root systems, accelerates growth and metabolism, boosts photosynthesis, and increases biomass"
    }
  ];

  return (
    <section className="advantages">
      <div className="container">
        <div className="advantages__header">
          <h2 className="advantages__title">
            Our Advantages ⭐
          </h2>
          <p className="advantages__description">
            Why thousands of farmers around the world choose our products
          </p>
        </div>

        <div className="advantages__grid">
          {advantages.map((advantage, index) => (
            <div key={index} className="advantages__card">
              <div className="icon">
                {advantage.icon}
              </div>
              <h3 className="title">
                {advantage.title}
              </h3>
              <p className="description">
                {advantage.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export { Advantages };
