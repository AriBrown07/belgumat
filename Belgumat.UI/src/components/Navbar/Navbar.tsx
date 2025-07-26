import React, { useState, useRef, useEffect } from 'react';
import { Search, Phone, Instagram, Music, Globe, Menu, X, ChevronDown, ChevronUp } from 'lucide-react';
import { Link } from 'react-router-dom';
import "./Navbar.scss"
import logo from "../../assets/Home/logo.png";
import { useNavigate } from 'react-router-dom';


const Navbar: React.FC = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isApplicationOpen, setIsApplicationOpen] = useState(false);
  const [isMobileApplicationOpen, setIsMobileApplicationOpen] = useState(false);
  const [isLanguageDropdownOpen, setIsLanguageDropdownOpen] = useState(false);
  const [currentLanguage, setCurrentLanguage] = useState("RU");

  const languageDropdownRef = useRef<HTMLDivElement>(null);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const toggleApplicationMenu = () => {
    setIsApplicationOpen(!isApplicationOpen);
  };

  const toggleMobileApplicationMenu = () => {
    setIsMobileApplicationOpen(!isMobileApplicationOpen);
  };

  const toggleLanguageDropdown = () => {
    setIsLanguageDropdownOpen((prev) => !prev);
  };

  const handleLanguageChange = (lang: string) => {
    setCurrentLanguage(lang);
    setIsLanguageDropdownOpen(false);

    const { hostname, pathname, search, hash } = window.location;
    let newHostname = hostname;

    if (lang === "EN") {
      // Если субдомен не начинается с "en.", добавляем его
      if (!hostname.startsWith("en.")) {
        newHostname = "en." + hostname;
      }
      const newUrl = `${window.location.protocol}//${newHostname}${pathname}${search}${hash}`;
      window.location.href = newUrl;
    }
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (languageDropdownRef.current && !languageDropdownRef.current.contains(event.target as Node)) {
        setIsLanguageDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const applicationItems = [
    { name: "Все культуры", path: "/application" },
    { name: "Зерновые злаковые культуры", path: "/cereals" },
    { name: "Картофель", path: "/potatoes" },
    { name: "Горох, фасоль, чечевица", path: "/legumes" },
    { name: "Свекла столовая", path: "/beet" },
    { name: "Морковь, редис", path: "/rootcrops" },
    { name: "Томаты, огурцы", path: "/vegetables" },
    { name: "Капуста", path: "/cabbage" },
    { name: "Баклажаны, кабачки, патиссоны", path: "/eggplants" },
    { name: "Лук, чеснок", path: "/oniongarlic" },
    { name: "Яблоня, груша, вишня, слива", path: "/fruittrees" },
    { name: "Виноград", path: "/grape" },
    { name: "Арбуз, дыня, тыква", path: "/melons" },
    { name: "Клубника, земляника", path: "/strawberries" },
    { name: "Малина, смородина, жимолость, крыжовник", path: "/berries" }
  ];



  const searchItems = [
    { name: "Все культуры", path: "/application" },
    { name: "Зерновые злаковые культуры", path: "/cereals" },
    { name: "Картофель", path: "/potatoes" },
    { name: "Горох, фасоль, чечевица", path: "/legumes" },
    { name: "Свекла столовая", path: "/beet" },
    { name: "Морковь, редис", path: "/rootcrops" },
    { name: "Томаты, огурцы", path: "/vegetables" },
    { name: "Капуста", path: "/cabbage" },
    { name: "Баклажаны, кабачки, патиссоны", path: "/eggplants" },
    { name: "Лук, чеснок", path: "/oniongarlic" },
    { name: "Яблоня, груша, вишня, слива", path: "/fruittrees" },
    { name: "Виноград", path: "/grape" },
    { name: "Арбуз, дыня, тыква", path: "/melons" },
    { name: "Клубника, земляника", path: "/strawberries" },
    { name: "Малина, смородина, жимолость, крыжовник", path: "/berries" },
    { name: "Контакты", path: "/contacts" },
    { name: "Сертификаты", path: "/certificates" },
    { name: "Документация", path: "/certificates" },
    { name: "Новости", path: "/news" },
    { name: "О нас", path: "/about" }
  ];

  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<typeof searchItems>([]);
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const navigate = useNavigate(); // если используешь react-router-dom v6+


  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const query = e.target.value;
    setSearchQuery(query);

    if (query.trim() === '') {
      setSearchResults([]);
    } else {
      const results = searchItems.filter(item =>
        item.name.toLowerCase().includes(query.toLowerCase())
      );
      setSearchResults(results);
    }
  };

  const handleSelectItem = (path: string) => {
    navigate(path);
    setSearchQuery('');
    setSearchResults([]);
  };



  return (
    <header className="header">
      <div className="header__top">
        <div className="container">
          <div className="header__logo">
            <Link to="/"><img src={logo} alt='Арепей НК' className='header__logo-icon' /></Link>
          </div>

          <div className="header__actions header__actions--desktop">
            <div className="search">
              <input
                type="text"
                placeholder="Поиск по сайту"
                value={searchQuery}
                onChange={handleSearchChange}
                onFocus={() => setIsSearchFocused(true)}
                onBlur={() => setTimeout(() => setIsSearchFocused(false), 200)} // нужна задержка, чтобы успеть кликнуть
              />
              <Search className="search-icon" />

              {isSearchFocused && searchResults.length > 0 && (
                <ul className="search-dropdown">
                  {searchResults.map((item, index) => (
                    <li
                      key={index}
                      onClick={() => handleSelectItem(item.path)}
                      className="search-dropdown__item"
                    >
                      {item.name}
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div className="social-icons">
              <Link
                to="tel:+375447355411"
                target="_blank"
                rel="noopener noreferrer"
              >
                <button className="icon-btn phone">
                  <Phone />
                </button>
              </Link>
              <Link
                to="https://www.instagram.com/belgumat.by"
                target="_blank"
                rel="noopener noreferrer"
              >
                <button className="icon-btn instagram">
                  <Instagram />
                </button>
              </Link>
              <Link
                to="https://www.tiktok.com/@belgumat.by"
                target="_blank"
                rel="noopener noreferrer"
              >
                <button className="icon-btn tiktok">
                  <Music />
                </button>
              </Link>
            </div>

            <div className="lang-dropdown" ref={languageDropdownRef}>
              <button className="lang-dropdown__toggle" onClick={toggleLanguageDropdown}>
                <Globe />
                <span>{currentLanguage}</span>
                {isLanguageDropdownOpen ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
              </button>
              <div className={`lang-dropdown__menu ${isLanguageDropdownOpen ? 'is-open' : ''}`}>
                <button className="lang-dropdown__item" onClick={() => handleLanguageChange("EN")}>English</button>
                <button className="lang-dropdown__item" onClick={() => handleLanguageChange("RU")}>Русский</button>
              </div>
            </div>
          </div>

          <div className="header__actions header__actions--mobile">
            <div className="social-icons">
              <Link
                to="tel:+375447355411"
                target="_blank"
                rel="noopener noreferrer"
              >
                <button className="icon-btn phone">
                  <Phone />
                </button>
              </Link>
              <Link
                to="https://www.instagram.com/belgumat.by"
                target="_blank"
                rel="noopener noreferrer"
              >
                <button className="icon-btn instagram">
                  <Instagram />
                </button>
              </Link>
              <Link
                to="https://www.tiktok.com/@belgumat.by"
                target="_blank"
                rel="noopener noreferrer"
              >
                <button className="icon-btn tiktok">
                  <Music />
                </button>
              </Link>
            </div>

            <div className="lang-dropdown" ref={languageDropdownRef}>
              <button className="lang-dropdown__toggle" onClick={toggleLanguageDropdown}>
                <Globe />
                <span>{currentLanguage}</span>
                {isLanguageDropdownOpen ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
              </button>
              <div className={`lang-dropdown__menu ${isLanguageDropdownOpen ? 'is-open' : ''}`}>
                <button className="lang-dropdown__item" onClick={() => handleLanguageChange("RU")}>Русский</button>
                <button className="lang-dropdown__item" onClick={() => handleLanguageChange("EN")}>English</button>
              </div>
            </div>

            <button
              className="header__menu-btn"
              onClick={toggleMobileMenu}
            >
              <Menu />
            </button>
          </div>
        </div>
      </div>

      <div className="header__nav header__nav--desktop">
        <div className="container">
          <nav>
            <Link to="/">Главная</Link>

            <div
              className="nav-item-dropdown"
              onMouseEnter={() => setIsApplicationOpen(true)}
              onMouseLeave={() => setIsApplicationOpen(false)}
            >
              <button
                className="nav-link"
                onClick={toggleApplicationMenu}
              >
                Применение
                {isApplicationOpen ? <ChevronUp className="chevron-icon" /> : <ChevronDown className="chevron-icon" />}
              </button>

              <div
                className={`dropdown-menu ${isApplicationOpen ? 'is-open' : ''}`}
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
            </div>

            <Link to="/certificates">Сертификаты</Link>
            <Link to="/news">Новости</Link>
            <Link to="/contacts">Контакты</Link>
            <Link to="/about">О нас</Link>
          </nav>
        </div>
      </div>

      <div className={`mobile-overlay ${isMobileMenuOpen ? 'is-open' : ''}`} onClick={toggleMobileMenu}>
        <div className={`mobile-menu ${isMobileMenuOpen ? 'is-open' : ''}`} onClick={(e) => e.stopPropagation()}>
          <button
            className="mobile-menu__close-btn"
            onClick={toggleMobileMenu}
          >
            <X />
          </button>

          <div className="mobile-search">
            <input
              type="text"
              placeholder="Поиск по сайту"
              value={searchQuery}
              onChange={handleSearchChange}
              onFocus={() => setIsSearchFocused(true)}
              onBlur={() => setTimeout(() => setIsSearchFocused(false), 200)}
            />
            <Search className="search-icon" />

            {isSearchFocused && searchResults.length > 0 && (
              <ul className="search-dropdown">
                {searchResults.map((item, index) => (
                  <li
                    key={index}
                    onClick={() => {
                      handleSelectItem(item.path);
                      setIsMobileMenuOpen(false); // Закрыть мобильное меню при выборе
                    }}
                    className="search-dropdown__item"
                  >
                    {item.name}
                  </li>
                ))}
              </ul>
            )}
          </div>

          <nav className="mobile-nav">
            <Link to="/" onClick={toggleMobileMenu}>Главная</Link>

            <div className="mobile-nav__item">
              <button
                className="mobile-nav__link"
                onClick={toggleMobileApplicationMenu}
              >
                Применение
                {isMobileApplicationOpen ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
              </button>

              <div className={`mobile-dropdown-menu ${isMobileApplicationOpen ? 'is-open' : ''}`}>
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
            </div>

            <Link to="/certificates" onClick={toggleMobileMenu} className='border-top'>Сертификаты</Link>
            <Link to="/news" onClick={toggleMobileMenu}>Новости</Link>
            <Link to="/contacts" onClick={toggleMobileMenu}>Контакты</Link>
            <Link to="/about" onClick={toggleMobileMenu}>О нас</Link>
          </nav>
        </div>
      </div>
    </header>
  );
};

export { Navbar };