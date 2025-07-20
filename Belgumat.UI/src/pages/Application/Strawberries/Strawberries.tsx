import React from 'react';
import "./Strawberries.scss"
import { Navbar } from '../../../components/Navbar/Navbar';
import { Footer } from '../../../components/Footer/Footer';

const Strawberries: React.FC = () => {
  return (
    <>
      <Navbar />
      <div className="fertilizer-recommendations13">
        <div className="recommendations-header">
          <h1 className="main-title">Рекомендации по применению</h1>
          <h2 className="subtitle">органического удобрения Гумат калия</h2>
          <h3 className="regulation-title">Регламенты использования на различных культурах</h3>
        </div>

        <div className="culture-section">
          <div className="culture-title">
            Клубника, земляника

          </div>
          <div className="recommendation-card">
            <h4 className="card-title">Обработка в период вегетации 3-х кратная обработка:</h4>
            <p className="card-description">
              – после начала роста весной;
              – 2 и 3 – я обработки с интервалом в 15 дней.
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
      <Footer />
    </>
  );
};






export { Strawberries };