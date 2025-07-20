import React, { useState, useEffect } from 'react';
import './Contact.scss';
import { Chatbot } from '../../components/Navbar/Chatbot/Chatbot';
import emailjs from '@emailjs/browser';

// Инициализация emailjs
emailjs.init('aRC8Um7Vb3Z8q6xTO');

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    fio: '',
    phone: '',
    email: '',
    company: '',
    message: '',
    captcha: ''
  });

  const [errors, setErrors] = useState({
    fio: '',
    phone: '',
    email: '',
    captcha: '',
    message: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<null | 'success' | 'error'>(null);
  const [phoneTouched, setPhoneTouched] = useState(false);
  const [emailTouched, setEmailTouched] = useState(false);
  const [showNotification, setShowNotification] = useState(false);

  // Валидация телефона
  const validatePhone = (phone: string): boolean => {
    const digits = phone.replace(/\D/g, '');
    const phoneRegex = /^(\+375|80)(29|25|44|33|17)\d{7}$/;
    return phoneRegex.test(phone) && digits.length === 12;
  };

  // Валидация email
  const validateEmail = (email: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  // Валидация телефона в реальном времени
  useEffect(() => {
    if (phoneTouched) {
      if (!formData.phone.trim()) {
        setErrors(prev => ({ ...prev, phone: 'Поле обязательно для заполнения' }));
      } else if (!validatePhone(formData.phone)) {
        setErrors(prev => ({
          ...prev,
          phone: 'Введите корректный номер (например: +375291234567)'
        }));
      } else {
        setErrors(prev => ({ ...prev, phone: '' }));
      }
    }
  }, [formData.phone, phoneTouched]);

  // Валидация email в реальном времени
  useEffect(() => {
    if (emailTouched) {
      if (!formData.email.trim()) {
        setErrors(prev => ({ ...prev, email: 'Поле обязательно для заполнения' }));
      } else if (!validateEmail(formData.email)) {
        setErrors(prev => ({
          ...prev,
          email: 'Введите корректный email (например: example@mail.com)'
        }));
      } else {
        setErrors(prev => ({ ...prev, email: '' }));
      }
    }
  }, [formData.email, emailTouched]);

  // Показываем уведомление при изменении submitStatus
  useEffect(() => {
    if (submitStatus) {
      setShowNotification(true);
      const timer = setTimeout(() => {
        setShowNotification(false);
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [submitStatus]);

  // Валидация формы перед отправкой
  const validateForm = (): boolean => {
    let valid = true;
    const newErrors = { ...errors };

    if (!formData.fio.trim()) {
      newErrors.fio = 'Поле обязательно для заполнения';
      valid = false;
    }

    if (!formData.message.trim()) {
      newErrors.message = 'Поле обязательно для заполнения';
      valid = false;
    }

    if (!formData.phone.trim() || !validatePhone(formData.phone)) {
      newErrors.phone = 'Введите корректный номер';
      valid = false;
    }

    if (!formData.email.trim() || !validateEmail(formData.email)) {
      newErrors.email = 'Введите корректный email';
      valid = false;
    }

    if (!formData.captcha.trim()) {
      newErrors.captcha = 'Поле обязательно для заполнения';
      valid = false;
    }

    setErrors(newErrors);
    return valid;
  };

  // Обработка изменений полей, включая автоформат номера телефона
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    let newValue = value;

    if (name === 'phone') {
      if (/^[78]/.test(value) && !value.startsWith('+')) {
        newValue = '+7' + value.slice(1);
      } else if (/^0/.test(value) && !value.startsWith('+375')) {
        newValue = '+375' + value.slice(1);
      }

      const digits = newValue.replace(/\D/g, '');
      if (digits.length > 12) return;
    }

    setFormData(prev => ({
      ...prev,
      [name]: newValue
    }));

    if (errors[name as keyof typeof errors]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  // Потеря фокуса — активируем валидацию
  const handleBlur = (e: React.FocusEvent<HTMLInputElement>) => {
    const { name } = e.target;
    if (name === 'phone') setPhoneTouched(true);
    if (name === 'email') setEmailTouched(true);
  };

  // Отправка формы
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setPhoneTouched(true);
    setEmailTouched(true);

    if (!validateForm()) return;

    setIsSubmitting(true);
    setSubmitStatus(null);

    try {
      await emailjs.send(
        'service_0p6i8dw',
        'template_cf6kl9v',
        {
          from_name: formData.fio,
          from_email: formData.email,
          phone: formData.phone,
          company: formData.company,
          message: formData.message
        }
      );

      setSubmitStatus('success');
      setFormData({
        fio: '',
        phone: '',
        email: '',
        company: '',
        message: '',
        captcha: ''
      });
      setPhoneTouched(false);
      setEmailTouched(false);
    } catch (error) {
      console.error('Ошибка при отправке формы:', error);
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  // Закрытие уведомления
  const closeNotification = () => {
    setShowNotification(false);
  };

  return (
    <div className="contact-page">
      <div className="contact-container">
        <h1 className="page-title">Свяжитесь с нами</h1>

        <div className="contact-grid">
          <div className="contact-form">
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <input
                  type="text"
                  name="fio"
                  placeholder="ФИО *"
                  value={formData.fio}
                  onChange={handleInputChange}
                  className={errors.fio ? 'error' : ''}
                />
                {errors.fio && <span className="error-message">{errors.fio}</span>}
              </div>

              <div className="form-group">
                <input
                  type="tel"
                  name="phone"
                  placeholder="Телефон * (например: +375291234567)"
                  value={formData.phone}
                  onChange={handleInputChange}
                  onBlur={handleBlur}
                  className={errors.phone ? 'error' : ''}
                />
                {errors.phone && <span className="error-message">{errors.phone}</span>}
              </div>

              <div className="form-group">
                <input
                  type="email"
                  name="email"
                  placeholder="Email *"
                  value={formData.email}
                  onChange={handleInputChange}
                  onBlur={handleBlur}
                  className={errors.email ? 'error' : ''}
                />
                {errors.email && <span className="error-message">{errors.email}</span>}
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
                  className={errors.message ? 'error' : ''}
                />
                {errors.message && <span className="error-message">{errors.message}</span>}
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
                  className={errors.captcha ? 'error' : ''}
                />
                {errors.captcha && <span className="error-message">{errors.captcha}</span>}
              </div>

              <button
                type="submit"
                className="submit-btn"
                disabled={isSubmitting || !!errors.phone || !!errors.email}
              >
                {isSubmitting ? 'Отправка...' : 'Отправить сообщение'}
              </button>

              {/* Всплывающее уведомление */}
              {showNotification && (
                <div className="notification-container">
                  <div className={`notification ${submitStatus}`}>
                    <button
                      className="close-btn"
                      onClick={closeNotification}
                      aria-label="Закрыть уведомление"
                    >
                      &times;
                    </button>
                    <div className="notification-content">
                      {submitStatus === 'success' ? (
                        <p>Ваше сообщение успешно отправлено!</p>
                      ) : (
                        <p>Ошибка при отправке. Пожалуйста, попробуйте позже.</p>
                      )}
                    </div>
                  </div>
                </div>
              )}
            </form>
          </div>

          {/* Блок контактов и чатбот */}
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

            <div className="chatbot-wrapper">
              <div className="chatbot-header">
                <Chatbot />
                <img
                  src="Bot.png"
                  alt="Грунтник"
                  className="bot-avatar"
                />
                <div className="bot-intro">
                  <h4>Грунтик</h4>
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
