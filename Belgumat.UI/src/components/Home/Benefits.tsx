import React from 'react';
import { Lightbulb, Sprout, Shield, HandHeart, Zap, Droplets, TrendingUp, Bug, Leaf, Apple } from 'lucide-react';
import '../../styles/Benefits.scss';

const Benefits: React.FC = () => {
  const advantages = [
    {
      icon: Sprout,
      text: "улучшает всхожесть семян, качество рассады и приживаемость черенков",
      position: { top: '15%', left: '5%' }
    },
    {
      icon: Shield,
      text: "повышает устойчивость растений к заболеваниям",
      position: { top: '15%', right: '5%' }
    },
    {
      icon: HandHeart,
      text: "смягчает стрессы рассады при пересадке",
      position: { top: '35%', left: '5%' }
    },
    {
      icon: Zap,
      text: "способствует более полному усвоению растениями минерального питания",
      position: { top: '35%', right: '5%' }
    },
    {
      icon: Droplets,
      text: "укрепляет корневую систему",
      position: { top: '55%', left: '5%' }
    },
    {
      icon: Leaf,
      text: "повышает засухо- и морозоустойчивость растений",
      position: { top: '55%', right: '5%' }
    },
    {
      icon: TrendingUp,
      text: "повышает урожайность на 15-40%",
      position: { top: '75%', left: '5%' }
    },
    {
      icon: Apple,
      text: "понижает содержание пестицидов в плодах",
      position: { top: '75%', right: '5%' }
    },
    {
      icon: Bug,
      text: "стимулирует иммунную систему растений",
      position: { bottom: '10%', left: '50%', transform: 'translateX(-50%)' }
    }
  ];

  return (
    <section className="advantages-section">
      <div className="advantages-header">
        <div className="advantages-header-content">
          <Lightbulb className="advantages-header-icon" />
          <h2 className="advantages-header-title">Гумат калия «ФК»</h2>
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