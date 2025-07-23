import React from 'react';
import "./Strawberries.scss"

const Strawberries: React.FC = () => {
  return (
    <>
    <title>Recommendations for use - POTASSIUM HUMATE "FC"</title>
      <div className="fertilizer-recommendations13">
        <div className="recommendations-header">
          <h1 className="main-title">Usage Recommendations</h1>
          <h2 className="subtitle">for Organic Fertilizer Potassium Humate</h2>
          <h3 className="regulation-title">Application Guidelines for Various Crops</h3>
        </div>

        <div className="culture-section">
          <div className="culture-title">
            Strawberry, Wild Strawberry
          </div>

          <div className="recommendation-card">
            <h4 className="card-title">Vegetation Period Treatment (3 applications):</h4>
            <p className="card-description">
              – after growth begins in spring; <br />
              – 2nd and 3rd treatments with 15-day intervals.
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
    </>
  );
};

export { Strawberries };
