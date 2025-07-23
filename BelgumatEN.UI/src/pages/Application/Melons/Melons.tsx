import React from 'react';
import "./Melons.scss"

const Melons: React.FC = () => {
  return (
    <>
    <title>Recommendations for use - POTASSIUM HUMATE "FC"</title>
      <div className="fertilizer-recommendations12">
        <div className="recommendations-header">
          <h1 className="main-title">Usage Recommendations</h1>
          <h2 className="subtitle">for Organic Fertilizer Potassium Humate</h2>
          <h3 className="regulation-title">Application Guidelines for Various Crops</h3>
        </div>

        <div className="culture-section">
          <div className="culture-title">
            Watermelon, Melon, Pumpkin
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

              <div className="card-section">
                <h5 className="section-title">Working Solution Consumption:</h5>
                <p className="section-text">– 3 liters per 10 – 50 seeds.</p>
              </div>
            </div>

            <div className="recommendation-card">
              <h4 className="card-title">Vegetation Period Treatment (3 sprays):</h4>
              <p className="card-description">
                – during the vine formation stage; <br />
                – during the leaf whorl stage; <br />
                – during head formation; <br />
                – 15–20 days after the second spray.
              </p>

              <div className="card-section">
                <h5 className="section-title">Preparation of Working Solution:</h5>
                <p className="section-text">– Dilute 1 liter potassium humate in 500 liters water.</p>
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

export { Melons };
