import React from 'react';
import { DollarSign, TrendingUp, Calculator } from 'lucide-react';

export default function EconomicEffect() {
  return (
    <section className="economic-effect">
      <div className="container">
        <div className="economic-effect__content">
          <div className="economic-effect__header">
            <div className="icon">
              <DollarSign />
            </div>
            <h2 className="title">
              Экономический эффект
            </h2>
          </div>

          <div className="economic-effect__card">
            <div className="economic-effect__grid">
              <div className="economic-effect__section">
                <h3 className="title">
                  <TrendingUp />
                  Увеличение прибыли
                </h3>
                <p className="description">
                  Использование гуминового удобрения Гумат калия «ФК» дает 
                  положительный экономический эффект за счет:
                </p>
                <ul className="list">
                  <li>
                    <span className="checkmark">✓</span>
                    Увеличения урожайности на 15-30%
                  </li>
                  <li>
                    <span className="checkmark">✓</span>
                    Улучшения качества продукции
                  </li>
                  <li>
                    <span className="checkmark">✓</span>
                    Снижения затрат на другие удобрения
                  </li>
                </ul>
              </div>

              <div className="economic-effect__section">
                <h3 className="title">
                  <Calculator />
                  Расчет эффективности
                </h3>
                <div className="economic-effect__calculation">
                  <div className="value">
                    3-5 руб.
                  </div>
                  <div className="label">
                    прибыль с каждого рубля вложений
                  </div>
                </div>
                <p className="economic-effect__note">
                  Окупаемость инвестиций составляет 300-500% 
                  при правильном применении удобрения согласно 
                  рекомендациям специалистов.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}