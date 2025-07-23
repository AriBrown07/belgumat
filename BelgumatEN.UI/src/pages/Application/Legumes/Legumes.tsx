import React from 'react';
import "./Legumes.scss"

const Legumes: React.FC = () => {
  return (
    <>
    <title>Recommendations for use - POTASSIUM HUMATE "FC"</title>
      <div className="fertilizer-recommendations3">
        <div className="recommendations-header">
          <h1 className="main-title">Usage Recommendations</h1>
          <h2 className="subtitle">for Organic Fertilizer Potassium Humate</h2>
          <h3 className="regulation-title">Application Guidelines for Various Crops</h3>
        </div>

        <div className="culture-section">
          <div className="culture-title">
            Peas, Beans, Lentils
          </div>

          <div className="cards-container">
            <div className="recommendation-card">
              <h4 className="card-title">Seed Treatment</h4>
              <p className="card-description">
                Soak seeds for 10-15 hours before planting.
              </p>

              <div className="card-section">
                <h5 className="section-title">Preparation of Working Solution:</h5>
                <p className="section-text">
                  – Dilute 1 part concentrated potassium humate in 50 parts water.
                </p>
              </div>
            </div>

            <div className="recommendation-card">
              <h4 className="card-title">Vegetation Period Treatment (3 times):</h4>
              <p className="card-description">
                – at 3-5 leaf stage; <br />
                – at 6-8 leaf stage; <br />
                – at flowering stage.
              </p>

              <div className="card-section">
                <h5 className="section-title">Preparation of Working Solution:</h5>
                <p className="section-text">– Dilute 1 liter potassium humate in 300 liters water.</p>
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

export { Legumes };
