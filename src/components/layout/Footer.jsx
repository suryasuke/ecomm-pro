import React from 'react';
import { Link } from 'react-router-dom';
import '../../styles/Footer.css';

export const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-grid">
          
          <div className="footer-info">
            <Link to="/" className="footer-logo">
              STORE.
            </Link>
            <p className="footer-text">
              Your one-stop destination for modern, premium goods. We deliver quality directly to your doorstep.
            </p>
          </div>

          <div>
            <h4 className="footer-heading">Shop</h4>
            <ul className="footer-list">
              <li><Link to="/products" className="footer-link">All Products</Link></li>
              <li><Link to="/products?category=Electronics" className="footer-link">Electronics</Link></li>
              <li><Link to="/products?category=Fashion" className="footer-link">Fashion</Link></li>
              <li><Link to="/products?category=Home" className="footer-link">Home & Living</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="footer-heading">Support</h4>
            <ul className="footer-list">
              <li><Link to="/contact" className="footer-link">Contact Us</Link></li>
              <li><Link to="/faq" className="footer-link">FAQs</Link></li>
              <li><Link to="/shipping" className="footer-link">Shipping Info</Link></li>
              <li><Link to="/returns" className="footer-link">Returns</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="footer-heading">Legal</h4>
            <ul className="footer-list">
              <li><Link to="/privacy" className="footer-link">Privacy Policy</Link></li>
              <li><Link to="/terms" className="footer-link">Terms of Service</Link></li>
            </ul>
          </div>

        </div>

        <div className="footer-bottom">
          <p className="footer-copyright">
            © {new Date().getFullYear()} STORE. All rights reserved.
          </p>
          <div className="footer-socials">
            {/* Social icons placeholder */}
            <div className="social-icon" />
            <div className="social-icon" />
            <div className="social-icon" />
          </div>
        </div>
      </div>
    </footer>
  );
};
