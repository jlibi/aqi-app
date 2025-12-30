import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './HamburgerMenu.css';

function HamburgerMenu() {
  const [isOpen, setIsOpen] = useState(false);

  const handleToggle = () => {
    setIsOpen(!isOpen);
  };

  return (
    <div className="hamburger-menu">
      {/* Hamburger Icon */}
      <button className="hamburger-icon" onClick={handleToggle}>
        <div className={`bar ${isOpen ? 'open' : ''}`}></div>
        <div className={`bar ${isOpen ? 'open' : ''}`}></div>
        <div className={`bar ${isOpen ? 'open' : ''}`}></div>
      </button>

      {/* Navigation Menu */}
      <nav className={`nav-menu ${isOpen ? 'open' : ''}`}>
        <ul>
          <li>
            <Link to="/" onClick={handleToggle}>Home</Link>
          </li>
          <li>
            <Link to="/favorites" onClick={handleToggle}>Favorites</Link>
          </li>
          <li>
            <a href="#settings" onClick={handleToggle}>Settings</a>
          </li>
        </ul>
      </nav>
    </div>
  );
}

export default HamburgerMenu;
