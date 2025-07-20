import React from 'react';
import { Star, Users, Award, ShieldPlus } from 'lucide-react';
import '../styles/Advantages.scss';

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
      description: "Научно доказанное увеличение урожайности на 15-40% без вреда для экосистемы"
    },
    {
      icon: <Award />,
      title: "Сочетание с другими удобрениями",
      description: "Легко совмещается с обычными агротехническими приёмами"
    },
    {
      icon: <ShieldPlus />,
      title: "Придает растению силу",
      description: "Укрепляет корневую систему, ускоряет рост и обмен веществ, усиление фотосинтеза и увеличение биомассы"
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
            Почему выбирают нашу продукцию тысячи сельхозпроизводителей по всему миру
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