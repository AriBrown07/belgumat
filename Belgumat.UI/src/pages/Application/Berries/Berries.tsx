import React from 'react';
import "./Berries.scss"
import { Navbar } from '../../../components/Navbar/Navbar';
import { Footer } from '../../../components/Footer/Footer';

const Berries: React.FC = () => {
  return (
    <>
      <Navbar />
      <div className="fertilizer-recommendations14">
        <div className="recommendations-header">
          <h1 className="main-title">Рекомендации по применению</h1>
          <h2 className="subtitle">органического удобрения Гумат калия</h2>
          <h3 className="regulation-title">Регламенты использования на различных культурах</h3>
        </div>

        <div className="culture-section">
          <div className="culture-title">
            Малина, смородина, жимолость, крыжовник

          </div>

          <div className="cards-container">
            <div className="recommendation-card">
              <h4 className="card-title">Обработка семян</h4>
              <p className="card-description">
                Замачивание черенков в течение 24 часов путем погружения на 1/3 в рабочий раствор.
              </p>

              <div className="card-section">
                <h5 className="section-title">Приготовление рабочего раствора:</h5>
                <p className="section-text">
                  – 1 часть концентрированного гумат калия развести в 30 частях воды.

                </p>
              </div>

              <div className="card-section">
                <h5 className="section-title">Расход рабочего раствора:</h5>
                <p className="section-text">– 3 л на 10 – 50 шт.</p>
              </div>
            </div>

            <div className="recommendation-card">
              <h4 className="card-title">Обработка в период вегетации 3-х кратное опрыскивание:</h4>
              <p className="card-description">
                – в фазу бутонизации;
                – после цветения;
                – в период налива ягод.
              </p>

              <div className="card-section">
                <h5 className="section-title">Приготовление рабочего раствора:</h5>
                <p className="section-text">– 1л гумат калия развести в 500л воды.</p>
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






export { Berries };