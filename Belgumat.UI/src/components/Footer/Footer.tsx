import React from 'react';
import logoImage from '../../assets/Home/logo.png';
import './Footer.scss'
import { Link } from 'react-router-dom';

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
                <a href="tel:+375447355411" className="footer__link">
                  <span className="footer__icon">📞</span>
                  +375 (44) 735-54-11
                </a>
              </li>
              <li className="footer__item">
                <a
                  href="mailto:arepej@yandex.ru?subject=Вопрос с сайта&body=Здравствуйте,"
                  className="footer__link"
                  onClick={(e) => {
                    // Если на ПК не открывается, предлагаем скопировать email
                    if (!/Mobi|Android|iPhone/i.test(navigator.userAgent)) {
                      e.preventDefault();
                      navigator.clipboard.writeText("arepej@yandex.ru");
                      alert("Email скопирован: arepej@yandex.ru");
                    }
                  }}
                >
                  <span className="footer__icon">✉️</span>
                  arepej@yandex.ru
                </a>
              </li>
              <li className="footer__item">
                <a
                  href="https://maps.google.com?q=Брест, Республика Беларусь"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer__link"
                >
                  <span className="footer__icon">📍</span>
                  Брест, Республика Беларусь
                </a>
              </li>
            </ul>
          </div>

          <div className="footer__section">
            <h3 className="footer__title">Продукция</h3>
            <ul className="footer__list">
              <li className="footer__item">
                <Link
                  to="/"
                  className="footer__link"
                  onClick={() => window.scrollTo({
                    top: 0,
                    behavior: 'smooth'
                  })}
                >
                  Гумат калия
                </Link>
              </li>
              <li className="footer__item">
                <Link
                  to="/application"
                  className="footer__link"
                  onClick={() => window.scrollTo({
                    top: 0,
                    behavior: 'smooth'
                  })}
                >
                  Рекомендации по применению
                </Link>
              </li>
              <li className="footer__item">
                <Link
                  to="/certificates"
                  className="footer__link"
                  onClick={() => window.scrollTo({
                    top: 0,
                    behavior: 'smooth'
                  })}
                >
                  Сертификаты
                </Link>
              </li>
            </ul>
          </div>

          <div className="footer__section">
            <h3 className="footer__title">Поддержка</h3>
            <ul className="footer__list">
              <li className="footer__item">
                <Link
                  to="/contacts"
                  className="footer__link"
                  onClick={() => window.scrollTo({
                    top: 0,
                    behavior: 'smooth'
                  })}
                >
                  Техническая поддержка
                </Link>
              </li>
              <li className="footer__item">
                <Link
                  to="/contacts"
                  className="footer__link"
                  onClick={() => window.scrollTo({
                    top: 0,
                    behavior: 'smooth'
                  })}
                >
                  Консультации
                </Link>
              </li>
              <li className="footer__item">
                <Link
                  to="/certificates"
                  className="footer__link"
                  onClick={() => window.scrollTo({
                    top: 0,
                    behavior: 'smooth'
                  })}
                >
                  Документация
                </Link>
              </li>
            </ul>
            <Link
              to="/contacts"
              className="footer__link"
              onClick={() => window.scrollTo({
                top: 0,
                behavior: 'smooth'
              })}
            >
              <button className="footer__cta-button">
                ✉️ Написать нам
              </button>
            </Link>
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