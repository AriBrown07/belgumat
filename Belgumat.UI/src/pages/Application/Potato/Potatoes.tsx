import React from 'react';
import "./Potatoes.scss"
import { Navbar } from '../../../components/Navbar/Navbar';
import { Footer } from '../../../components/Footer/Footer';

const Potatoes: React.FC = () => {
  return (
    <>
      <Navbar />
      <div className="fertilizer-recommendations2">
        <div className="recommendations-header">
          <h1 className="main-title">Рекомендации по применению</h1>
          <h2 className="subtitle">органического удобрения Гумат калия</h2>
          <h3 className="regulation-title">Регламенты использования на различных культурах</h3>
        </div>

        <div className="culture-section">
          <div className="culture-title">
            Картофель

          </div>

          <div className="cards-container">
            <div className="recommendation-card">
              <h4 className="card-title">Обработка клубней</h4>
              <p className="card-description">
                Замачивание клубней перед посадкой в течение 1 – 2 часов.
              </p>

              <div className="card-section">
                <h5 className="section-title">Приготовление рабочего раствора:</h5>
                <p className="section-text">
                  – 1л гумат калия развести в 50 л воды.

                </p>
              </div>

              <div className="card-section">
                <h5 className="section-title">Расход рабочего раствора:</h5>
                <p className="section-text">– 15л на 1тн клубней.</p>
              </div>
            </div>

            <div className="recommendation-card">
              <h4 className="card-title">Обработка в период вегетации</h4>
              <p className="card-description">
                2-х кратная обработка:
                – в фазу 6-8 листьев;
                – в фазу бутонизации – начала цветения.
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

export { Potatoes };
