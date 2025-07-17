import React, { useState } from 'react';
import { Search, Phone, Instagram, Music, Globe, Menu, X, ChevronDown, ChevronUp } from 'lucide-react';
import logo from "../../../assets/Home/logo.png";
import { Link } from 'react-router-dom'; 


const Header: React.FC = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isApplicationOpen, setIsApplicationOpen] = useState(false);
  const [isMobileApplicationOpen, setIsMobileApplicationOpen] = useState(false);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const toggleApplicationMenu = () => {
    setIsApplicationOpen(!isApplicationOpen);
  };

  const toggleMobileApplicationMenu = () => {
    setIsMobileApplicationOpen(!isMobileApplicationOpen);
  };

  const applicationItems = [
    { name: "Зерновые злаковые культуры", path: "/cereals" },
    { name: "Картофель", path: "/potatoes" },
    { name: "Горох, фасоль, чечевица", path: "/legumes" },
    { name: "Свекла столовая", path: "/beet" },
    { name: "Морковь, редис", path: "/root-crops" },
    { name: "Томаты, огурцы", path: "/vegetables" },
    { name: "Капуста", path: "/cabbage" },
    { name: "Баклажаны, кабачки, патиссоны", path: "/eggplants" },
    { name: "Лук, чеснок", path: "/onion-garlic" },
    { name: "Яблоня, груша, вишня, слива", path: "/fruit-trees" },
    { name: "Виноград", path: "/grape" },
    { name: "Арбуз, дыня, тыква", path: "/melons" },
    { name: "Клубника, земляника", path: "/strawberries" },
    { name: "Малина, смородина, жимолость, крыжовник", path: "/berries" }
  ];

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
            <Link to="/">Главная</Link>

            {/* Кнопка "Применение" с выпадающим меню */}
            <div
              className="nav-item-with-dropdown"
              onMouseEnter={() => setIsApplicationOpen(true)}
              onMouseLeave={() => setIsApplicationOpen(false)}
            >
              <button
                className="nav-link"
                onClick={toggleApplicationMenu}
              >
                Применение
                <ChevronDown className="chevron-icon" />
              </button>

              {isApplicationOpen && (
                <div
                  className="dropdown-menu"
                  onMouseLeave={() => setIsApplicationOpen(false)}
                >
                  {applicationItems.map((item, index) => (
                    <Link
                      key={index}
                      to={item.path}
                      className="dropdown-item"
                      onClick={() => setIsApplicationOpen(false)}
                    >
                      {item.name}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <Link to="/certificates">Сертификаты</Link>
            <Link to="/news">Новости</Link>
            <Link to="/contacts">Контакты</Link>
            <Link to="/about">О нас</Link>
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
              <Link to="/" onClick={toggleMobileMenu}>Главная</Link>

              {/* Мобильное меню "Применение" */}
              <div className="mobile-nav-item">
                <Link to="/">
                  <button
                    className="mobile-nav-link"
                    onClick={toggleMobileApplicationMenu}
                  >
                    Применение
                     
                    
                    {isMobileApplicationOpen ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                  </button>
                </Link>

                {isMobileApplicationOpen && (
                  <div className="mobile-dropdown-menu">
                    {applicationItems.map((item, index) => (
                      <Link
                        key={index}
                        to={item.path}
                        className="mobile-dropdown-item"
                        onClick={toggleMobileMenu}
                      >
                        {item.name}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              <Link to="/certificates" onClick={toggleMobileMenu} className='border-top'>Сертификаты</Link>
              <Link to="/news" onClick={toggleMobileMenu}>Новости</Link>
              <Link to="/contacts" onClick={toggleMobileMenu}>Контакты</Link>
              <Link to="/about" onClick={toggleMobileMenu}>О нас</Link>
            </nav>
          </div>
        </div>
      )}
    </header>
  );
};

export { Header };