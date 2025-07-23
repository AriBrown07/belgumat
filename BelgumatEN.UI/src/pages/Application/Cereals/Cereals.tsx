import React from 'react';
import './Cereals.scss';

const Grain: React.FC = () => {
  return (
    <>
    <title>Recommendations for use - POTASSIUM HUMATE "FC"</title>
      <div className="fertilizer-recommendations1">
        <div className="recommendations-header">
          <h1 className="main-title">Usage Recommendations</h1>
          <h2 className="subtitle">for Organic Fertilizer Potassium Humate</h2>
          <h3 className="regulation-title">Application Guidelines for Various Crops</h3>
        </div>

        <div className="culture-section">
          <div className="culture-title">
            Cereal Grains
            <span className="culture-subtitle">(wheat, oats, barley, rye, millet)</span>
          </div>

          <div className="cards-container">
            <div className="recommendation-card">
              <h4 className="card-title">Seed Dressing</h4>
              <p className="card-description">
                Treat seeds at least 2 hours before sowing.
              </p>

              <div className="card-section">
                <h5 className="section-title">Preparation of Working Solution:</h5>
                <p className="section-text">
                  – Dilute 1 liter of potassium humate in 50 liters of water. <br />
                  (0.2–0.3 liters of potassium humate per 1 ton of seeds).
                </p>
              </div>

              <div className="card-section">
                <h5 className="section-title">Working Solution Consumption:</h5>
                <p className="section-text">– 10–15 liters per ton of seeds.</p>
              </div>
            </div>

            <div className="recommendation-card">
              <h4 className="card-title">Treatment During Vegetation Period</h4>
              <p className="card-description">
                Spray plants 2 or more times during vegetation with intervals of at least 10–14 days.
              </p>

              <div className="card-section">
                <h5 className="section-title">Main Phases:</h5>
                <p className="section-text">
                  Tillering and flag leaf formation. For winter crops, also spring tillering (regrowth).
                </p>
              </div>

              <div className="card-section">
                <h5 className="section-title">Preparation of Working Solution:</h5>
                <p className="section-text">– Dilute 1 liter of potassium humate in 300 liters of water.</p>
              </div>

              <div className="card-section">
                <h5 className="section-title">Working Solution Consumption:</h5>
                <p className="section-text">– 150–300* liters per hectare.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export { Grain };
