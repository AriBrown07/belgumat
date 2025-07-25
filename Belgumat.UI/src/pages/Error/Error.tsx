import React from 'react';
import { Leaf, ArrowLeft } from 'lucide-react';
import './Error.scss';

const Error404: React.FC = () => {
  const handleGoHome = () => {
    // В реальном приложении здесь был бы роутинг
    window.location.href = '/';
  };

  return (
    <div className="error-404">
      {/* Header */}
      
        
        

      {/* Main Content */}
      <main className="error-404__main">
        <div className="error-404__container">
          {/* 404 Card */}
          <div className="error-404__card">
            <div className="error-404__number">404</div>
            <h1 className="error-404__title">Страница не найдена</h1>
            <p className="error-404__description">
              К сожалению, запрашиваемая страница отсутствует на нашем сайте.
              <br />
              Возможно, она была перемещена или удалена.
            </p>
            
            <button onClick={handleGoHome} className="error-404__button">
              <ArrowLeft size={20} />
              Вернуться на главную
            </button>
          </div>

          {/* Decorative Elements */}
          <div className="error-404__decoration">
            <div className="error-404__plant">
              <div className="error-404__stem"></div>
              <Leaf className="error-404__leaf error-404__leaf--1" />
              <Leaf className="error-404__leaf error-404__leaf--2" />
              <Leaf className="error-404__leaf error-404__leaf--3" />
            </div>
          </div>
        </div>
      </main>

      {/* Footer Section */}
      <section className="error-404__footer-section">
        <div className="error-404__uniqueness">
          <div className="error-404__badge">
            <Leaf size={24} />
            <span>Экологичность</span>
          </div>
          <p className="error-404__footer-text">
            Вернитесь на главную страницу, чтобы узнать больше о наших 
            экологически чистых удобрениях и органических решениях для растений.
          </p>
        </div>
      </section>
    </div>
  );
};

export default Error404;