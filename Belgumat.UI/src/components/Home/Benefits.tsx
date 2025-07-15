import React from 'react';
import { Shield, Droplets, Leaf, Sun, CheckCircle, TrendingUp } from 'lucide-react';

export default function Benefits() {
  const benefits = [
    {
      icon: <Shield />,
      title: "Увеличивает устойчивость семян, корневой системы к неблагоприятным внешним условиям",
      description: "Повышает сопротивляемость растений к стрессам и болезням"
    },
    {
      icon: <Droplets />,
      title: "Улучшает водный режим растений, способствует более полному усвоению",
      description: "Оптимизирует водный баланс и питание растений"
    },
    {
      icon: <Leaf />,
      title: "Укрепляет иммунную систему",
      description: "Повышает естественную защиту растений"
    },
    {
      icon: <Sun />,
      title: "Повышает засухо- и солеустойчивость растений",
      description: "Адаптирует растения к сложным климатическим условиям"
    },
    {
      icon: <CheckCircle />,
      title: "Стимулирует иммунную систему растений",
      description: "Активирует природные защитные механизмы"
    },
    {
      icon: <TrendingUp />,
      title: "Повышает урожайность до 15-30%",
      description: "Значительно увеличивает продуктивность посевов"
    }
  ];

  return (
    <section 
      className="benefits"
      style={{
        backgroundImage: 'linear-gradient(rgba(0,0,0,0.7), rgba(0,0,0,0.7)), url("https://images.pexels.com/photos/974314/pexels-photo-974314.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1")'
      }}
    >
      <div className="container">
        <div className="benefits__header">
          <h2 className="benefits__title">
            Гумат калия «ФК»
          </h2>
          <p className="benefits__subtitle">
            Основные преимущества применения удобрения
          </p>
        </div>

        <div className="benefits__grid">
          {benefits.map((benefit, index) => (
            <div key={index} className="benefits__card">
              <div className="content">
                <div className="icon-wrapper">
                  {benefit.icon}
                </div>
                <div className="text">
                  <h3 className="title">
                    {benefit.title}
                  </h3>
                  <p className="description">
                    {benefit.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}