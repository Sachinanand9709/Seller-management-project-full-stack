import React from 'react';
import './Footer.css';

function Footer() {
  return (
    <footer className="footer-pro">
      <div className="footer-inner">
        <div className="footer-brand">
          <span className="footer-logo">🏪 SellerHub</span>
          <p className="footer-tagline">Empowering sellers, one review at a time.</p>
        </div>
        <div className="footer-links">
          <a href="#">Privacy</a>
          <a href="#">Terms</a>
          <a href="#">Support</a>
          <a href="#">API Docs</a>
        </div>
        <div className="footer-copy">© 2025 SellerHub · Built with React + Spring Boot</div>
      </div>
    </footer>
  );
}

export default Footer;
