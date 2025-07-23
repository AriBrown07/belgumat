import React from 'react';
import "./Grape.scss"

const Grape: React.FC = () => {
  return (
    <>
    <title>Recommendations for use - POTASSIUM HUMATE "FC"</title>
      <div className="fertilizer-recommendations11">
        <div className="recommendations-header">
          <h1 className="main-title">Usage Recommendations</h1>
          <h2 className="subtitle">for Organic Fertilizer Potassium Humate</h2>
          <h3 className="regulation-title">Application Guidelines for Various Crops</h3>
        </div>

        <div className="culture-section">
          <div className="culture-title">
            Grape
          </div>

          <div className="cards-container">
            <div className="recommendation-card">
              <h4 className="card-title">Cutting Treatment</h4>
              <p className="card-description">
                Soak cuttings for 24 hours by immersing one-third in the working solution.
              </p>

              <div className="card-section">
                <h5 className="section-title">Preparation of Working Solution:</h5>
                <p className="section-text">
                  – Dilute 100 ml of potassium humate in 30 liters of water.
                </p>
              </div>

              <div className="card-section">
                <h5 className="section-title">Working Solution Consumption:</h5>
                <p className="section-text">– 3 liters per 10–50 cuttings.</p>
              </div>
            </div>

            <div className="recommendation-card">
              <h4 className="card-title">Treatment During Vegetation (3 treatments):</h4>
              <p className="card-description">
                – at the budding phase; <br />
                – after flowering; <br />
                – during berry filling.
              </p>

              <div className="card-section">
                <h5 className="section-title">Preparation of Working Solution:</h5>
                <p className="section-text">– Dilute 1 liter of potassium humate in 500 liters of water.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export { Grape };
