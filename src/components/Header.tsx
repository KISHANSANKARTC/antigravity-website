import React from 'react';
import { Link } from 'react-router-dom';
import './Header.css';

const Header: React.FC = () => {
  return (
    <header className="global-header">
      <div className="header-container">
        <Link to="/" className="logo-link">
          <img 
            src="/assets/marcellis-logo-white.png" 
            alt="Marc Ellis" 
            className="global-logo" 
          />
        </Link>
      </div>
    </header>
  );
};

export default Header;
