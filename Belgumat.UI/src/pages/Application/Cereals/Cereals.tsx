import React from 'react';
import './Cereals.scss';
import { Navbar } from '../../../components/Navbar/Navbar';
import { Footer } from '../../../components/Footer/Footer';

const Grain: React.FC = () => {
  return (
    <>
      <Navbar />
      <div className="fertilizer-recommendations1">
        <div className="recommendations-header">
          <h1 className="main-title">Рекомендации по применению</h1>
          <h2 className="subtitle">органического удобрения Гумат калия</h2>
          <h3 className="regulation-title">Регламенты использования на различных культурах</h3>
        </div>

        <div className="culture-section">
          <div className="culture-title">
            Зерновые злаковые культуры
            <span className="culture-subtitle">(пшеница, овес, ячмень, рожь, просо)</span>
          </div>

          <div className="cards-container">
            <div className="recommendation-card">
              <h4 className="card-title">Протравливание семян</h4>
              <p className="card-description">
                Протравливание семян не менее чем за 2 часа до посева.
              </p>

              <div className="card-section">
                <h5 className="section-title">Приготовление рабочего раствора:</h5>
                <p className="section-text">
                  – 1л гумат калия развести в 50 л воды.
                  <br />
                  (0,2-0,3л гумат калия на 1тн семян).
                </p>
              </div>

              <div className="card-section">
                <h5 className="section-title">Расход рабочего раствора:</h5>
                <p className="section-text">– 10-15л/т семян.</p>
              </div>
            </div>

            <div className="recommendation-card">
              <h4 className="card-title">Обработка в период вегетации</h4>
              <p className="card-description">
                Опрыскивание растений в период вегетации 2 и более раз с интервалом не менее 10-14 дней.
              </p>

              <div className="card-section">
                <h5 className="section-title">Основные фазы:</h5>
                <p className="section-text">
                  кущение и формирование флагового листа. Для озимых также весеннее кущение (отрастание).
                </p>
              </div>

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

export { Grain };
