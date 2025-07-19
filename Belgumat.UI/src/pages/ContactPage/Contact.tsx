import React, { useState } from 'react';
import './Contact.scss';
import { Chatbot } from '../Home/components/Chatbot';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    fio: '',
    phone: '',
    email: '',
    company: '',
    message: '',
    captcha: ''
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    // Здесь можно добавить отправку данных на сервер
  };

  return (
    <div className="contact-page">
      <div className="contact-container">
        <h1 className="page-title">Свяжитесь с нами</h1>
        
        <div className="contact-grid">
          {/* Форма обратной связи */}
          <div className="contact-form">
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <input
                  type="text"
                  name="fio"
                  placeholder="ФИО *"
                  value={formData.fio}
                  onChange={handleInputChange}
                  required
                />
              </div>
              
              <div className="form-group">
                <input
                  type="tel"
                  name="phone"
                  placeholder="Телефон *"
                  value={formData.phone}
                  onChange={handleInputChange}
                  required
                />
              </div>
              
              <div className="form-group">
                <input
                  type="email"
                  name="email"
                  placeholder="Email *"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                />
              </div>
              
              <div className="form-group">
                <input
                  type="text"
                  name="company"
                  placeholder="Название компании"
                  value={formData.company}
                  onChange={handleInputChange}
                />
              </div>
              
              <div className="form-group">
                <textarea
                  name="message"
                  placeholder="Ваше сообщение *"
                  value={formData.message}
                  onChange={handleInputChange}
                  rows={5}
                  required
                />
              </div>
              
              <div className="captcha-group">
                <div className="captcha-image">
                  <img 
                    src="/path-to-captcha-image.png" 
                    alt="Капча"
                  />
                </div>
                <input
                  type="text"
                  name="captcha"
                  placeholder="Введите код с картинки *"
                  value={formData.captcha}
                  onChange={handleInputChange}
                  required
                />
              </div>
              
              <button type="submit" className="submit-btn">
                Отправить сообщение
              </button>
            </form>
          </div>

          {/* Информационный блок */}
          <div className="contact-info">
            <div className="office-card">
              <h3>Контактная информация</h3>
              <div className="contact-item">
                <i className="icon-phone"></i>
                <span>+375 44 735-54-11</span>
              </div>
              <div className="contact-item">
                <i className="icon-email"></i>
                <span>ogere@yandex.ru</span>
              </div>
              <div className="contact-item">
                <i className="icon-clock"></i>
                <div>
                  <p>ПН-ПТ: 9:00-21:00</p>
                  <p>СБ-ВС: выходной</p>
                </div>
              </div>
            </div>

            {/* Чат-бот */}
            <div className="chatbot-wrapper">
              <div className="chatbot-header">
                
                <div className="chatbot-container">
                <Chatbot />
                </div>

                <img 
                  src="Bot.png" 
                  alt="Грунтник"
                  className="bot-avatar"
                />

    
              
                <div className="bot-intro">
                  <h4>Грунтник</h4>
                  <p>Ваш персональный помощник</p>
                </div>
              </div>
              
           
              
              
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export { Contact };