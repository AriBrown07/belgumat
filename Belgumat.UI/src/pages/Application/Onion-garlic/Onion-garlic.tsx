import React from 'react';
import "./Onion-garlic.scss"
import { Navbar } from '../../../components/Navbar/Navbar';
import { Footer } from '../../../components/Footer/Footer';

const Oniongarlic: React.FC = () => {
  return (
    <>
      <Navbar />
      <div className="fertilizer-recommendations9">
        <div className="recommendations-header">
          <h1 className="main-title">Рекомендации по применению</h1>
          <h2 className="subtitle">органического удобрения Гумат калия</h2>
          <h3 className="regulation-title">Регламенты использования на различных культурах</h3>
        </div>

        <div className="culture-section">
          <div className="culture-title">
            Лук, чеснок

          </div>

          <div className="cards-container">
            <div className="recommendation-card">
              <h4 className="card-title">Обработка семян</h4>
              <p className="card-description">
                Замачивание семян перед посадкой в течение 1-2 часов.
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
              <h4 className="card-title">Обработка в период вегетации 3-х кратная обработка:</h4>
              <p className="card-description">
                – в фазу появления 2 – 3 листа;
                – 2 и 3–я с интервалами 10 – 15 дней.
                – в фазу цветения.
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

export { Oniongarlic };