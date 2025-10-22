import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer>
      {/* Newsletter Section */}
      <div className="footer-newsletter">
        <div className="container">
          <div className="newsletter-container">
            <h4>Stay Updated</h4>
            <p>Subscribe to our newsletter for the latest coffee updates, special offers, and events!</p>
            <form className="newsletter-form">
              <input type="email" name="email" placeholder="Enter your email address" required />
              <button type="submit">Subscribe</button>
            </form>
          </div>
        </div>
      </div>
      
      <div className="container">
        <div className="footer-content">
          <div className="footer-logo">
            <Link to="/" className="logo">
              <i className="fas fa-coffee"></i>
              <span>Kapehan ni Kharl</span>
            </Link>
            <p>Bringing the finest coffee experience to Laguna, one cup at a time.</p>
          </div>
          <div className="footer-info">
            <h4>Contact Information</h4>
            <p><i className="fas fa-map-marker-alt"></i> Blk 4 Lot 22 ph1 Centennial Homes Pulo Cabuyao Laguna</p>
            <p><i className="fas fa-phone"></i> 09947437933</p>
            <p><i className="fas fa-envelope"></i> KapehanNiKharl@gmail.com</p>
            <p><i className="fas fa-clock"></i> Open Daily: 7:00 AM - 10:00 PM</p>
          </div>
          <div className="footer-social">
            <h4>Follow Us</h4>
            <div className="social-links">
              <a href="#" className="facebook" aria-label="Facebook">
                <i className="fab fa-facebook-f"></i>
              </a>
              <a href="#" className="twitter" aria-label="Twitter">
                <i className="fab fa-twitter"></i>
              </a>
              <a href="#" className="instagram" aria-label="Instagram">
                <i className="fab fa-instagram"></i>
              </a>
              <a href="#" className="youtube" aria-label="YouTube">
                <i className="fab fa-youtube"></i>
              </a>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; 2024 Kapehan ni Kharl. All rights reserved. | <Link to="/contact">Privacy Policy</Link> | <Link to="/contact">Terms of Service</Link></p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

