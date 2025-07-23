import React from 'react';
import { Leaf, Lightbulb } from 'lucide-react';
import uniquenessImage from "../images/unique.png";
import "../styles/Uniqueness.scss"

const Uniqueness: React.FC = () => {
  return (
    <>
      <div className="uniqueness-header">
        <div className="uniqueness-header-content">
          <Lightbulb className="uniqueness-header-icon" />
          <h2 className="uniqueness-header-title">Uniqueness</h2>
        </div>
      </div>

      <section className="section uniqueness-section">
        <div className="section-container">
          <div className="uniqueness-grid">
            <div className="uniqueness-visual">
              <div className="uniqueness-circle">
                <img
                  src={uniquenessImage}
                  alt="Environmentally friendly fertilizer"
                  className="uniqueness-image"
                />
                <div className="uniqueness-badge">
                  <Leaf className="icon-sm" />
                </div>
              </div>
              {/* Добавленное изображение */}

            </div>

            <div className="uniqueness-content">
              <div className="uniqueness-card">
                <p>
                  An environmentally friendly fertilizer with a high content of humic substances (at least 80 g /l).
                </p>
              </div>

              <div className="uniqueness-card">
                <p>
                  The active preparation contains not only humic, but also low-molecular-weight fulvic acids in high concentration, which improve the digestibility of nutrients.
                </p>
              </div>

              <div className="uniqueness-card">
                <p>
                 This preparation contains humic acids 17-20%, fulvic acids 15-18%, potassium - 13-15%, as well as other micro- and macronutrients.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export { Uniqueness };