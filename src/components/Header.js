import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    // Close menu when route changes
    setIsMenuOpen(false);
    document.body.classList.remove('menu-open');
    
    // Cleanup function
    return () => {
      document.body.classList.remove('menu-open');
    };
  }, [location.pathname]);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
    document.body.classList.toggle('menu-open');
  };

  const isActive = (path) => {
    return location.pathname === path ? 'active' : '';
  };

  return (
    <header>
      <div className="container">
        <nav className="navbar">
          <Link to="/" className="logo">☕ Kapehan ni Kharl</Link>
          <ul className={`nav-links ${isMenuOpen ? 'active' : ''}`}>
            <li><Link to="/" className={isActive('/')}>Home</Link></li>
            <li><Link to="/menu" className={isActive('/menu')}>Menu</Link></li>
            <li><Link to="/contact" className={isActive('/contact')}>Contact</Link></li>
            <li>
              <Link to="/order" className={`btn-secondary ${isActive('/order')}`}>
                Order Now <span className="cart-count">0</span>
              </Link>
            </li>
          </ul>
          <div className={`menu-icon ${isMenuOpen ? 'active' : ''}`} onClick={toggleMenu}>
            <span></span>
            <span></span>
            <span></span>
          </div>
        </nav>
      </div>
    </header>
  );
};

export default Header;
