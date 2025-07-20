import React from 'react';
import logoImage from '../../assets/Home/logo.png';
import './Footer.scss'

const Footer: React.FC = () => {
  return (
    
    <footer className="footer">
      
      <div className="footer__container">
        <div className="footer__content">
          <div className="footer__brand">
            <div className="footer__logo">
              <img src={logoImage} alt="АРБЕЛЕЙ НК" className="footer__logo-image" />
            </div>
            <p className="footer__description">
              Производство и поставка высококачественных органических удобрений для сельского хозяйства
            </p>
          </div>

          <div className="footer__section">
            <h3 className="footer__title">Контакты</h3>
            <ul className="footer__list">
              <li className="footer__item">
                <span className="footer__icon">📞</span>
                +375 44 735-54-11 
              </li>
              <li className="footer__item">
                <span className="footer__icon">✉️</span>
                arepej@yandex.ru
              </li>
              <li className="footer__item">
                <span className="footer__icon">📍</span>
                 Брест, Республика Беларусь
              </li>
            </ul>
          </div>

          <div className="footer__section">
            <h3 className="footer__title">Продукция</h3>
            <ul className="footer__list">
              <li className="footer__item">Гумат калия</li>
              <li className="footer__item">Рекомендации по применению</li>
              <li className="footer__item">Сертификаты</li>
            </ul>
          </div>

          <div className="footer__section">
            <h3 className="footer__title">Поддержка</h3>
            <ul className="footer__list">
              <li className="footer__item">Техническая поддержка</li>
              <li className="footer__item">Консультации</li>
              <li className="footer__item">Документация</li>
            </ul>
            <button className="footer__cta-button">
              ✉️ Написать нам
            </button>
          </div>
        </div>

        <div className="footer__bottom">
          <p className="footer__copyright">
            © 2025 ООО «АРЕПЕЙ НК». Все права защищены.
          </p>
        </div>
      </div>
    </footer>
  );
};

export { Footer };