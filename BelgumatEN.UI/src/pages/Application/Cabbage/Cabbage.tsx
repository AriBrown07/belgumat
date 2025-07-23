import React from 'react';
import "./Cabbage.scss"

const Cabbage: React.FC = () => {
  return (
    <>
    <title>Recommendations for use - POTASSIUM HUMATE "FC"</title>
      <div className="fertilizer-recommendations7">
        
        <div className="recommendations-header">
          <h1 className="main-title">Usage Recommendations</h1>
          <h2 className="subtitle">for Organic Fertilizer Potassium Humate</h2>
          <h3 className="regulation-title">Application Guidelines for Various Crops</h3>
        </div>

        <div className="culture-section">
          <div className="culture-title">
            Cabbage
          </div>

          <div className="cards-container">
            <div className="recommendation-card">
              <h4 className="card-title">Seed Treatment</h4>
              <p className="card-description">
                Soak seeds before planting for 10-15 hours.
              </p>

              <div className="card-section">
                <h5 className="section-title">Preparation of Working Solution:</h5>
                <p className="section-text">
                  – Dilute 1 part of concentrated potassium humate in 50 parts of water.
                </p>
              </div>

              <div className="card"></div>
            </div>

            <div className="recommendation-card">
              <h4 className="card-title">Vegetation Period Treatment: 3-time spraying:</h4>
              <p className="card-description">
                – 2–3 days after transplanting into the soil; <br />
                – at the leaf whorl phase — head formation; <br />
                – 10–12 days after the second spraying.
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

export { Cabbage };
