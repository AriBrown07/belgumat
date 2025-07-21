import React from 'react';
import { TrendingUp, Calculator } from 'lucide-react';
import '../styles/EconomicEffect.scss';

const EconomicEffect: React.FC = () => {
  return (
    <section className="economic-effect">
      <div className="container">
        <div className="economic-effect__content">
          <div className="economic-effect__header">
            <div className="icon">
              <img src='gif1.gif' />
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
                    Увеличения урожайности на 15-40%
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
                  Расчет окупаемости
                </h3>
                <div className="economic-effect__calculation">
                  <div className="value">
                    30-40 %
                  </div>
                  <div className="label">
                    прибыль с каждого рубля вложений
                  </div>
                </div>
                <p className="economic-effect__note">
                  При соблюдении агротехнических рекомендаций применение удобрений гарантирует стабильную и положительную окупаемость инвестиций
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export { EconomicEffect };