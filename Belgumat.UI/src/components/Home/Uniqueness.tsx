import React from 'react';
import { Sprout, TrendingUp, Award } from 'lucide-react';

export default function Uniqueness() {
  const features = [
    {
      icon: <Sprout />,
      title: "Стимулирует рост",
      subtitle: "растений"
    },
    {
      icon: <TrendingUp />,
      title: "Повышает",
      subtitle: "урожайность"
    },
    {
      icon: <Award />,
      title: "Улучшает",
      subtitle: "качество"
    }
  ];

  return (
    <section className="uniqueness">
      <div className="container">
        <div className="uniqueness__header">
          <h2 className="uniqueness__title">
            🌱 Уникальность
          </h2>
          <p className="uniqueness__description">
            Эффективное многофункциональное удобрение с высоким 
            содержанием гуминовых веществ для здоровья 
            растений и повышения урожайности.
          </p>
        </div>

        <div className="uniqueness__grid">
          {features.map((feature, index) => (
            <div key={index} className="uniqueness__card">
              <div className="icon">
                {feature.icon}
              </div>
              <h3 className="title">
                {feature.title}
              </h3>
              <p className="subtitle">{feature.subtitle}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}