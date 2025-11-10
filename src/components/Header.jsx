import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import '../styles/components.css';

const Header = ({ cartCount }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="header">
      <div className="container">
        <div className="nav-wrapper">
          <Link to="/" className="logo">
            <h2>Wambui's Closet</h2>
          </Link>
          
          <nav className={`nav ${isMenuOpen ? 'nav-open' : ''}`}>
            <Link to="/" onClick={() => setIsMenuOpen(false)}>Home</Link>
            <Link to="/products" onClick={() => setIsMenuOpen(false)}>Products</Link>
            <Link to="/hairstyles" onClick={() => setIsMenuOpen(false)}>Hair Styles</Link>
            <Link to="/news" onClick={() => setIsMenuOpen(false)}>News</Link>
            <Link to="/contact" onClick={() => setIsMenuOpen(false)}>Contact</Link>
          </nav>

          <div className="nav-actions">
            <Link to="/cart" className="cart-icon">
              <span>🛒</span>
              {cartCount > 0 && <span className="cart-count">{cartCount}</span>}
            </Link>
            <button 
              className="menu-toggle"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              <span></span>
              <span></span>
              <span></span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;