import React from 'react';
import "./Fruittrees.scss"
import { Navbar } from '../../../components/Navbar/Navbar';
import { Footer } from '../../../components/Footer/Footer';

const Fruittrees: React.FC = () => {

  return (
    <>
      <Navbar />
      <div className="fertilizer-recommendations10">
        <div className="recommendations-header">
          <h1 className="main-title">Рекомендации по применению</h1>
          <h2 className="subtitle">органического удобрения Гумат калия</h2>
          <h3 className="regulation-title">Регламенты использования на различных культурах</h3>
        </div>

        <div className="culture-section">
          <div className="culture-title">
            Яблоня, груша, вишня, слива

          </div>

          <div className="cards-container">
            <div className="recommendation-card">
              <h4 className="card-title">Обработка черенков</h4>
              <p className="card-description">
                Замачивание черенков в течение 24 часов путем погружения на 1/3 в рабочий раствор.
              </p>

              <div className="card-section">
                <h5 className="section-title">Приготовление рабочего раствора:</h5>
                <p className="section-text">
                  – 100 мл гумат калия развести в 30 л воды.

                </p>
              </div>

              <div className="card-section">
                <h5 className="section-title">Расход рабочего раствора:</h5>
                <p className="section-text">– 3 л на 10 – 50 шт.</p>
              </div>
            </div>

            <div className="recommendation-card">
              <h4 className="card-title">Обработка в период вегетации 4-х кратная обработка:</h4>
              <p className="card-description">
                – через 5 – 7 дней после цветения;
                – в начале физиологического опадания завязей;
                – в период закладки цветочных почек;
                – в период интенсивного роста плодов.
              </p>

              <div className="card-section">
                <h5 className="section-title">Приготовление рабочего раствора:</h5>
                <p className="section-text">– 1л гумат калия развести в 500л воды.</p>
              </div>



            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};




export { Fruittrees };