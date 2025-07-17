import React from 'react';
import { Star, Users, Award, Truck } from 'lucide-react';


  const Advantages: React.FC = () => {
  const advantages = [
    {
      icon: <Star />,
      title: "Экологически чистый",
      description: "Изготавливается из природных компонентов без вредных химических добавок"
    },
    {
      icon: <Users />,
      title: "Увеличивает урожайность",
      description: "Научно доказанное увеличение урожайности на 15-30% при правильном применении"
    },
    {
      icon: <Award />,
      title: "Создание при температуре не менее 60°C",
      description: "Специальная технология производства гарантирует высокое качество продукта"
    },
    {
      icon: <Truck />,
      title: "Быстрая доставка по России",
      description: "Оперативная доставка удобрений в любую точку страны собственным транспортом"
    }
  ];

  return (
    <section className="advantages">
      <div className="container">
        <div className="advantages__header">
          <h2 className="advantages__title">
            Наши преимущества ⭐
          </h2>
          <p className="advantages__description">
            Почему выбирают нашу продукцию тысячи сельхозпроизводителей по всей России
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