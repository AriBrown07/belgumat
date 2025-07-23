import React from 'react';
import "./Potatoes.scss"

const Potatoes: React.FC = () => {
  return (
    <>
    <title>Recommendations for use - POTASSIUM HUMATE "FC"</title>
      <div className="fertilizer-recommendations2">
        <div className="recommendations-header">
          <h1 className="main-title">Usage Recommendations</h1>
          <h2 className="subtitle">for Organic Fertilizer Potassium Humate</h2>
          <h3 className="regulation-title">Application Guidelines for Various Crops</h3>
        </div>

        <div className="culture-section">
          <div className="culture-title">
            Potato
          </div>

          <div className="cards-container">
            <div className="recommendation-card">
              <h4 className="card-title">Tuber Treatment</h4>
              <p className="card-description">
                Soak tubers for 1–2 hours before planting.
              </p>

              <div className="card-section">
                <h5 className="section-title">Preparation of Working Solution:</h5>
                <p className="section-text">
                  – Dilute 1 liter of potassium humate in 50 liters of water.
                </p>
              </div>

              <div className="card-section">
                <h5 className="section-title">Working Solution Consumption:</h5>
                <p className="section-text">– 15 liters per 1 ton of tubers.</p>
              </div>
            </div>

            <div className="recommendation-card">
              <h4 className="card-title">Vegetation Period Treatment</h4>
              <p className="card-description">
                Two applications: <br />
                – at 6–8 leaf stage; <br />
                – at budding to beginning of flowering.
              </p>

              <div className="card-section">
                <h5 className="section-title">Preparation of Working Solution:</h5>
                <p className="section-text">– Dilute 1 liter of potassium humate in 300 liters of water.</p>
              </div>

              <div className="card-section">
                <h5 className="section-title">Working Solution Consumption:</h5>
                <p className="section-text">– 150 – 300* liters per hectare.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export { Potatoes };
