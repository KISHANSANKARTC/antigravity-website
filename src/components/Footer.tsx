import React from 'react';
import './Footer.css';

const Footer: React.FC = () => {
  return (
    <footer className="footer-section">
      <div className="footer-line"></div>
      <div className="footer-graphic">
        <div className="floating-orb"></div>
        <div className="floating-ring"></div>
      </div>
      <div className="footer-content text-mono">
        <div className="footer-left">
          © 2026 DMS — DIGITAL MARKETING SQUAD
        </div>
        <div className="footer-right">
          <a href="#" className="hoverable">IG</a> · 
          <a href="#" className="hoverable">TW</a> · 
          <a href="#" className="hoverable">LI</a> · 
          <a href="https://www.tdmsquad.com" className="hoverable">www.tdmsquad.com</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
