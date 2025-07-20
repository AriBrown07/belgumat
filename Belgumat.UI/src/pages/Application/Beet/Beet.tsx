import React from 'react';
import "./Beet.scss"
import { Navbar } from '../../../components/Navbar/Navbar';
import { Footer } from '../../../components/Footer/Footer';

const Beet: React.FC = () => {
  return (
    <>
    <Navbar />
      <div className="fertilizer-recommendations4">
        <div className="recommendations-header">
          <h1 className="main-title">Рекомендации по применению</h1>
          <h2 className="subtitle">органического удобрения Гумат калия</h2>
          <h3 className="regulation-title">Регламенты использования на различных культурах</h3>
        </div>

        <div className="culture-section">
          <div className="culture-title">
            Свекла столовая

          </div>

          <div className="cards-container">
            <div className="recommendation-card">
              <h4 className="card-title">Обработка семян</h4>
              <p className="card-description">
                Замачивание семян перед посадкой в течение 10-15 часов.
              </p>

              <div className="card-section">
                <h5 className="section-title">Приготовление рабочего раствора:</h5>
                <p className="section-text">
                  – 1 часть концентрированного гумат калия развести в 50 частях воды.

                </p>
              </div>

              <div className="card">

              </div>
            </div>

            <div className="recommendation-card">
              <h4 className="card-title">Обработка в период вегетации 2-х кратная обработка:</h4>
              <p className="card-description">
                – в фазу 2-3 настоящих листьев;
                – в фазу смыкания листьев растений в рядах.
              </p>

              <div className="card-section">
                <h5 className="section-title">Приготовление рабочего раствора:</h5>
                <p className="section-text">– 1л гумат калия развести в 300л воды.</p>
              </div>


              <div className="card-section">
                <h5 className="section-title">Расход рабочего раствора:</h5>
                <p className="section-text">– 150 – 300* л/га.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};

export { Beet };
