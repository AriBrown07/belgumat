import React from 'react';
import logoImage from '../../assets/Home/logo.png';
import './Footer.scss';
import { Link } from 'react-router-dom';

const Footer: React.FC = () => {
  return (
    <footer className="footer">
      <div className="footer__container">
        <div className="footer__content">
          <div className="footer__brand">
            <div className="footer__logo">
              <img src={logoImage} alt="AREPEY NK" className="footer__logo-image" />
            </div>
            <p className="footer__description">
              Production and supply of high-quality organic fertilizers for agriculture
            </p>
          </div>

          <div className="footer__section">
            <h3 className="footer__title">Contacts</h3>
            <ul className="footer__list">
              <li className="footer__item">
                <a href="tel:+375447355411" className="footer__link">
                  <span className="footer__icon">📞</span>
                  +375 (44) 735-54-11
                </a>
              </li>
              <li className="footer__item">
                <a
                  href="mailto:arepej@yandex.ru?subject=Website Inquiry&body=Hello,"
                  className="footer__link"
                  onClick={(e) => {
                    if (!/Mobi|Android|iPhone/i.test(navigator.userAgent)) {
                      e.preventDefault();
                      navigator.clipboard.writeText("arepej@yandex.ru");
                      alert("Email copied: arepej@yandex.ru");
                    }
                  }}
                >
                  <span className="footer__icon">✉️</span>
                  arepei25@gmail.com
                </a>
              </li>
              <li className="footer__item">
                <a
                  href="https://yandex.by/maps/-/CHTOMVp3"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer__link"
                >
                  <span className="footer__icon">📍</span>
                  Grodno region, Oshmyansky district, Kolchunskoye r-s, 19/1, near the village, Kolchuna
                </a>
              </li>
            </ul>
          </div>

          <div className="footer__section">
            <h3 className="footer__title">Products</h3>
            <ul className="footer__list">
              <li className="footer__item">
                <Link
                  to="/"
                  className="footer__link"
                  onClick={() =>
                    window.scrollTo({
                      top: 0,
                      behavior: 'smooth',
                    })
                  }
                >
                  Potassium Humate
                </Link>
              </li>
              <li className="footer__item">
                <Link
                  to="/application"
                  className="footer__link"
                  onClick={() =>
                    window.scrollTo({
                      top: 0,
                      behavior: 'smooth',
                    })
                  }
                >
                  Application Recommendations
                </Link>
              </li>
              <li className="footer__item">
                <Link
                  to="/certificates"
                  className="footer__link"
                  onClick={() =>
                    window.scrollTo({
                      top: 0,
                      behavior: 'smooth',
                    })
                  }
                >
                  Certificates
                </Link>
              </li>
            </ul>
          </div>

          <div className="footer__section">
            <h3 className="footer__title">Support</h3>
            <ul className="footer__list">
              <li className="footer__item">
                <Link
                  to="/contacts"
                  className="footer__link"
                  onClick={() =>
                    window.scrollTo({
                      top: 0,
                      behavior: 'smooth',
                    })
                  }
                >
                  Technical Support
                </Link>
              </li>
              <li className="footer__item">
                <Link
                  to="/contacts"
                  className="footer__link"
                  onClick={() =>
                    window.scrollTo({
                      top: 0,
                      behavior: 'smooth',
                    })
                  }
                >
                  Consultations
                </Link>
              </li>
              <li className="footer__item">
                <Link
                  to="/certificates"
                  className="footer__link"
                  onClick={() =>
                    window.scrollTo({
                      top: 0,
                      behavior: 'smooth',
                    })
                  }
                >
                  Documentation
                </Link>
              </li>
            </ul>
            <Link
              to="/contacts"
              className="footer__link"
              onClick={() =>
                window.scrollTo({
                  top: 0,
                  behavior: 'smooth',
                })
              }
            >
              <button className="footer__cta-button">
                ✉️ Contact Us
              </button>
            </Link>
          </div>
        </div>

        <div className="footer__bottom">
          <p className="footer__copyright">
            © 2025 AREPEY NK LLC. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export { Footer };
