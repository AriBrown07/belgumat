import React from 'react';
import { Phone, Mail, MapPin, MessageCircle } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__grid">
          <div className="footer__section">
            <div className="logo">
              <div className="badge">
                ООО
              </div>
              <div className="name">АРБЕЛЕЙ НК</div>
            </div>
            <p className="description">
              Производство и поставка высококачественных 
              органических удобрений для сельского хозяйства
            </p>
          </div>

          <div className="footer__section">
            <h3 className="title">Контакты</h3>
            <ul className="contacts">
              <li>
                <Phone />
                8 (800) 123-45-67
              </li>
              <li>
                <Mail />
                info@arbelei.ru
              </li>
              <li>
                <MapPin />
                Москва, Россия
              </li>
            </ul>
          </div>

          <div className="footer__section">
            <h3 className="title">Продукция</h3>
            <ul className="links">
              <li><a href="#">Гумат калия</a></li>
              <li><a href="#">Органические удобрения</a></li>
              <li><a href="#">Стимуляторы роста</a></li>
              <li><a href="#">Сертификаты</a></li>
            </ul>
          </div>

          <div className="footer__section">
            <h3 className="title">Поддержка</h3>
            <ul className="links">
              <li><a href="#">Консультации</a></li>
              <li><a href="#">Техническая поддержка</a></li>
              <li><a href="#">Документация</a></li>
            </ul>
            <button className="support-button">
              <MessageCircle />
              Написать нам
            </button>
          </div>
        </div>

        <div className="footer__bottom">
          <p>&copy; 2024 ООО «АРБЕЛЕЙ НК». Все права защищены.</p>
        </div>
      </div>
    </footer>
  );
}