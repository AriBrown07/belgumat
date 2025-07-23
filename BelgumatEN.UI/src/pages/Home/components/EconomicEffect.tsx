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
              Economic Effect
            </h2>
          </div>

          <div className="economic-effect__card">
            <div className="economic-effect__grid">
              <div className="economic-effect__section">
                <h3 className="title">
                  <TrendingUp />
                  Increased Profitability
                </h3>
                <p className="description">
                  The use of potassium humate "FK" fertilizer provides a positive economic effect through:
                </p>
                <ul className="list">
                  <li>
                    <span className="checkmark">✓</span>
                    15–40% yield increase
                  </li>
                  <li>
                    <span className="checkmark">✓</span>
                    Improved product quality
                  </li>
                  <li>
                    <span className="checkmark">✓</span>
                    Reduced costs for other fertilizers
                  </li>
                </ul>
              </div>

              <div className="economic-effect__section">
                <h3 className="title">
                  <Calculator />
                  Payback Calculation
                </h3>
                <div className="economic-effect__calculation">
                  <div className="value">
                    30–40%
                  </div>
                  <div className="label">
                    profit from every ruble invested
                  </div>
                </div>
                <p className="economic-effect__note">
                  When following agronomic recommendations, the use of the fertilizer guarantees stable and positive investment returns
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
