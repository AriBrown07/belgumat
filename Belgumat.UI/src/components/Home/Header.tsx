import React, { useState } from 'react';
import { Search, Phone, Instagram, Music, Globe, Menu, X } from 'lucide-react';
import logo from "../../assets/Home/logo.png";


const Header: React.FC = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <header className="header">
      {/* Top header */}
      <div className="header__top">
        <div className="container">
          {/* Logo */}
          <div className="header__logo">
            <img src={logo} alt='Арепей НК' className='header__logo-icon' />
          </div>

          {/* Desktop actions */}
          <div className="header__actions header__actions--desktop">
            {/* Search */}
            <div className="header__search">
              <input
                type="text"
                placeholder="Поиск по сайту"
              />
              <Search className="search-icon" />
            </div>

            {/* Social icons */}
            <div className="header__social">
              <button className="phone">
                <Phone />
              </button>
              <button className="instagram">
                <Instagram />
              </button>
              <button className="tiktok">
                <Music />
              </button>
            </div>

            {/* Language switcher */}
            <div className="header__language">
              <Globe />
              <button>RU</button>
            </div>
          </div>

          {/* Mobile actions */}
          <div className="header__actions header__actions--mobile">
            {/* Social icons */}
            <div className="header__social">
              <button className="phone">
                <Phone />
              </button>
              <button className="instagram">
                <Instagram />
              </button>
              <button className="tiktok">
                <Music />
              </button>
            </div>

            {/* Language switcher */}
            <div className="header__language">
              <Globe />
              <button>RU</button>
            </div>

            {/* Mobile menu button */}
            <button 
              className="header__mobile-menu-btn"
              onClick={toggleMobileMenu}
            >
              <Menu />
            </button>
          </div>
        </div>
      </div>

      {/* Desktop Navigation menu */}
      <div className="header__nav header__nav--desktop">
        <div className="container">
          <nav>
            <a href="#">Главная</a>
            <a href="#">Применение</a>
            <a href="#">Сертификаты</a>
            <a href="#">Новости</a>
            <a href="#">Контакты</a>
            <a href="#">О нас</a>
          </nav>
        </div>
      </div>

      {/* Mobile menu overlay */}
      {isMobileMenuOpen && (
        <div className="header__mobile-overlay" onClick={toggleMobileMenu}>
          <div className="header__mobile-menu" onClick={(e) => e.stopPropagation()}>
            {/* Close button */}
            <button 
              className="header__mobile-close"
              onClick={toggleMobileMenu}
            >
              <X />
            </button>

            {/* Mobile search */}
            <div className="header__mobile-search">
              <input
                type="text"
                placeholder="Поиск по сайту"
              />
              <Search className="search-icon" />
            </div>

            {/* Mobile navigation */}
            <nav className="header__mobile-nav">
              <a href="#" onClick={toggleMobileMenu}>Главная</a>
              <a href="#" onClick={toggleMobileMenu}>Применение</a>
              <a href="#" onClick={toggleMobileMenu}>Сертификаты</a>
              <a href="#" onClick={toggleMobileMenu}>Новости</a>
              <a href="#" onClick={toggleMobileMenu}>Контакты</a>
              <a href="#" onClick={toggleMobileMenu}>О нас</a>
            </nav>
          </div>
        </div>
      )}
    </header>
  );
};
export { Header };