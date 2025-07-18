import React, { useState } from 'react';
import './Contact.scss';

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
  };

  return (
    <div className="contact-form-container">
      <div className="contact-form-wrapper">
        <h2 className="contact-title">Свяжитесь с нами</h2>
        
        <div className="contact-content">
          <div className="form-section">
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <input
                  type="text"
                  name="fio"
                  placeholder="ФИО"
                  value={formData.fio}
                  onChange={handleInputChange}
                  className="form-input"
                />
              </div>
              
              <div className="form-group">
                <input
                  type="tel"
                  name="phone"
                  placeholder="Телефон"
                  value={formData.phone}
                  onChange={handleInputChange}
                  className="form-input"
                />
              </div>
              
              <div className="form-group">
                <input
                  type="email"
                  name="email"
                  placeholder="email@example.com"
                  value={formData.email}
                  onChange={handleInputChange}
                  className="form-input"
                />
              </div>
              
              <div className="form-group">
                <input
                  type="text"
                  name="company"
                  placeholder="Название компании"
                  value={formData.company}
                  onChange={handleInputChange}
                  className="form-input"
                />
              </div>
              
              <div className="form-group">
                <textarea
                  name="message"
                  placeholder="Сообщение"
                  value={formData.message}
                  onChange={handleInputChange}
                  className="form-textarea"
                  rows={4}
                />
              </div>
              
              <div className="captcha-section">
                <label className="captcha-label">
                  Защита от автоматических сообщений *
                </label>
                <div className="captcha-container">
                  <div className="captcha-image">
                    <img 
                      src="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjgwIiB2aWV3Qm94PSIwIDAgMjAwIDgwIiBmaWxsPSJub25lIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciPgo8cmVjdCB3aWR0aD0iMjAwIiBoZWlnaHQ9IjgwIiBmaWxsPSIjZjBmMGYwIi8+CjxwYXRoIGQ9Ik0yMCAzMGwxNSAxNSAxNS0xNSAxNSAxNSIgc3Ryb2tlPSIjMzMzIiBzdHJva2Utd2lkdGg9IjIiIGZpbGw9Im5vbmUiLz4KPHN2ZyB4PSI4MCIgeT0iMjAiIHdpZHRoPSI0MCIgaGVpZ2h0PSI0MCIgdmlld0JveD0iMCAwIDQwIDQwIj4KPHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHZpZXdCb3g9IjAgMCA0MCA0MCI+CjxyZWN0IHg9IjUiIHk9IjUiIHdpZHRoPSIzMCIgaGVpZ2h0PSIzMCIgcng9IjUiIGZpbGw9IiNmZmYiIHN0cm9rZT0iIzMzMyIgc3Ryb2tlLXdpZHRoPSIyIi8+CjxwYXRoIGQ9Ik0xNSAxNWgxMHYxMGgtMTB6IiBmaWxsPSIjNjY2Ii8+CjwvZz4KPC9zdmc+Cg==" 
                      alt="Captcha"
                    />
                  </div>
                  <input
                    type="text"
                    name="captcha"
                    placeholder="Введите символы"
                    value={formData.captcha}
                    onChange={handleInputChange}
                    className="captcha-input"
                  />
                </div>
              </div>
              
              <button type="submit" className="submit-button">
                Отправить
              </button>
            </form>
          </div>
          
          <div className="info-section">
            <div className="office-info">
              <h3 className="office-title">Головной офис</h3>
              <div className="contact-details">
                <p className="phone">+375 44 735-54-11</p>
                <p className="email">огерєі@yandex.ru</p>
                <div className="schedule">
                  <p className="schedule-title">Время работы:</p>
                  <p className="schedule-time">ПН-ПТ: 9:00-21:00</p>
                  <p className="schedule-time">СБ-ВС: выходной</p>
                </div>
              </div>
            </div>
            
            <div className="illustration">
              <div className="bot-scene">
                <div className="plant-icon">
                  <div className="leaf leaf-left"></div>
                  <div className="leaf leaf-right"></div>
                  <div className="stem"></div>
                </div>
                
                <div className="robot-character">
                  <div className="character-photo">
                    <img 
                      src="/Picsart_25-07-12_12-19-41-776 2.png" 
                      alt="Грунтник"
                      className="character-image"
                    />
                  </div>
                </div>
                
                <div className="speech-bubble">
                  <div className="bubble-content">
                    <p>Я — Грунтник, ваш персональный помощник в подборе удобрений и решении агрономических задач.</p>
                    <p>🔹 Подскажу, как исправить проблемы с почвой и растениями.</p>
                    <p>🔹 Дам рекомендации по повышению урожайности.</p>
                    <p>Напишите ваш вопрос — и я постараюсь помочь!</p>
                  </div>
                  <div className="bubble-tail"></div>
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