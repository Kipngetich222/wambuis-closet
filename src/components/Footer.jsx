import React from 'react';
import { Link } from 'react-router-dom';
// import Newsletter from './Newsletter';
import '../styles/components.css';

const Footer = () => {
  return (
    <footer className="footer">
      {/* <Newsletter /> */}
      
      <div className="footer-main">
        <div className="container">
          <div className="footer-grid">
            <div className="footer-section">
              <h3>Wambui's Closet</h3>
              <p>Your premier destination for quality wigs and hair products. We're committed to helping you look and feel your best.</p>
              <div className="social-links">
            <a 
              href="https://facebook.com/yourpage" 
              target="_blank" 
              rel="noopener noreferrer"
              className="social-link facebook"
            >
              Facebook
            </a>
            <a 
              href="https://wa.me/yournumber" 
              target="_blank" 
              rel="noopener noreferrer"
              className="social-link whatsapp"
            >
              WhatsApp
            </a>
            <a 
              href="https://instagram.com/yourprofile" 
              target="_blank" 
              rel="noopener noreferrer"
              className="social-link instagram"
            >
              Instagram
            </a>
          </div>
            </div>

            <div className="footer-section">
              <h4>Quick Links</h4>
              <ul>
                <li><Link to="/">Home</Link></li>
                <li><Link to="/products">Products</Link></li>
                <li><Link to="/hairstyles">Hair Styles</Link></li>
                <li><Link to="/news">News</Link></li>
                <li><Link to="/contact">Contact</Link></li>
              </ul>
            </div>

            <div className="footer-section">
              <h4>Products</h4>
              <ul>
                <li><a href="#">Human Hair Wigs</a></li>
                <li><a href="#">Synthetic Wigs</a></li>
                <li><a href="#">Hair Extensions</a></li>
                <li><a href="#">Hair Care Products</a></li>
                <li><a href="#">Accessories</a></li>
              </ul>
            </div>

            <div className="footer-section">
              <h4>Contact Info</h4>
              <ul className="contact-info">
                <li>📞 +254 712 345 678</li>
                <li>✉️ info@wambuiscloset.com</li>
                {/* <li>📍 Nairobi, Kenya</li>
                <li>🕒 Mon - Sat: 9:00 - 18:00</li> */}
              </ul>
            </div>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container">
          <p>&copy; 2025 Wambui's Closet. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;