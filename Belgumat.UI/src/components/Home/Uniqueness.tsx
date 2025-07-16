import React from 'react';
import { Leaf, Lightbulb } from 'lucide-react';
import uniquenessImage from "../images/unique.png";
import "../../styles/Uniqueness.scss"

const Uniqueness: React.FC = () => {
  return (
    <>
      <div className="uniqueness-header">
        <div className="uniqueness-header-content">
          <Lightbulb className="uniqueness-header-icon" />
          <h2 className="uniqueness-header-title">Уникальность</h2>
        </div>
      </div>

      <section className="section uniqueness-section">
        <div className="section-container">
          <div className="uniqueness-grid">
            <div className="uniqueness-visual">
              <div className="uniqueness-circle">
                <img
                  src={uniquenessImage}
                  alt="Экологически чистое удобрение"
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
                  Экологически чистое удобрение с высоким содержанием гуминовых веществ (не менее 80 г/л).
                </p>
              </div>

              <div className="uniqueness-card">
                <p>
                  Активный препарат содержащий не только гуминовые, но и в высокой концентрации низкомолекулярные фульвокислоты, улучшающие усвояемость питательных веществ.
                </p>
              </div>

              <div className="uniqueness-card">
                <p>
                  В данном препарате содержатся гуминовые кислоты 17-20%, фульвовые кислоты 15-18%, калий - 13-15%, а также другие микро- и макроэлементы.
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