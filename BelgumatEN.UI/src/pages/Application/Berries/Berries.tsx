import React from 'react';
import "./Berries.scss"

const Berries: React.FC = () => {
  return (
    <>
    <title>Recommendations for use - POTASSIUM HUMATE "FC"</title>
      <div className="fertilizer-recommendations14">
        <div className="recommendations-header">
          <h1 className="main-title">Usage Recommendations</h1>
          <h2 className="subtitle">for Organic Fertilizer Potassium Humate</h2>
          <h3 className="regulation-title">Application Guidelines for Various Crops</h3>
        </div>

        <div className="culture-section">
          <div className="culture-title">
            Raspberry, Currant, Honeysuckle, Gooseberry
          </div>

          <div className="cards-container">
            <div className="recommendation-card">
              <h4 className="card-title">Cutting Treatment</h4>
              <p className="card-description">
                Soak cuttings for 24 hours by immersing one-third into the working solution.
              </p>

              <div className="card-section">
                <h5 className="section-title">Preparation of Working Solution:</h5>
                <p className="section-text">
                  – Dilute 1 part of concentrated potassium humate in 30 parts of water.
                </p>
              </div>

              <div className="card-section">
                <h5 className="section-title">Working Solution Consumption:</h5>
                <p className="section-text">– 3 liters per 10–50 cuttings.</p>
              </div>
            </div>

            <div className="recommendation-card">
              <h4 className="card-title">Vegetation Period Treatment: 3-time spraying:</h4>
              <p className="card-description">
                – At the budding stage; <br />
                – After flowering; <br />
                – During berry filling.
              </p>

              <div className="card-section">
                <h5 className="section-title">Preparation of Working Solution:</h5>
                <p className="section-text">– Dilute 1 liter of potassium humate in 500 liters of water.</p>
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

export { Berries };
