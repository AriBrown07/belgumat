import React, { useState } from 'react';
import './SocialToggle.scss';
import logoSocial from './image/Group34.png'
import phoneIcon from './image/image51.png';
import In from './image/image30.png';
import Vb from './image/image50.png';
import Tg from './image/image49.png';
import Gmail from './image/image48.png'

const SocialToggle: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleSocials = () => setIsOpen(prev => !prev);

  const socials = [
    { name: 'Instagram', icon: In, url: 'https://instagram.com/belgumat.by' },
    { name: 'Viber', icon: Vb, url: 'viber://chat' },
    { name: 'Telegram', icon: Tg, url: 'https://t.me/yourname' },
    { name: 'Gmail', icon: Gmail, url: 'https://mail.google.com' },
    { name: 'Phone', icon: phoneIcon, url: 'tel:+375447355411' },
  ];

  return (
    <div className="social-toggle">
      {socials.map((social, index) => (
        <a
          key={social.name}
          href={social.url}
          className={`social-toggle__icon ${isOpen ? 'active' : ''}`}
          style={{ transitionDelay: `${index * 60}ms` }}
          target="_blank"
          rel="noopener noreferrer"
        >
          <img src={social.icon} alt={social.name} />
        </a>
      ))}

      <button className="social-toggle__main" onClick={toggleSocials}>
        <img src={logoSocial} alt="Toggle" />
      </button>
    </div>
  );
};

export {SocialToggle};
