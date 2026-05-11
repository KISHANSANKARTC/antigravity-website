import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import './Footer.css';

const Footer: React.FC = () => {
  const footerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    // ScrollTrigger is no longer hiding the footer, making it 100% reliable
  }, []);

  return (
    <footer className="site-footer" ref={footerRef}>
      <div className="footer-top-container">
        {/* Column 1 */}
        <div className="footer-col">
          <h4 className="footer-heading footer-heading-with-logo">
            <img src="/assets/footer.jpg" alt="Marc Ellis" className="footer-small-logo-icon" />
            Marc Ellis
          </h4>
          <p className="footer-desc">
            Award-Winning Strategic Talent Partner focused within the technology ecosystem. Operating across the United Arab Emirates, the Kingdom of Saudi Arabia and Qatar.
          </p>
        </div>
        
        {/* Column 2 */}
        <div className="footer-col">
          <h4 className="footer-heading">Services</h4>
          <ul className="footer-links">
            <li><Link to="/services/recruitment">Recruitment Solutions</Link></li>
            <li><Link to="/services/rpo">HR as a Service · RPO</Link></li>
            <li><Link to="/services/outsourcing">Outsourcing Solutions</Link></li>
            <li><Link to="/services/executive-search">Executive Search</Link></li>
            <li><Link to="/services/managed-services">Managed Services</Link></li>
            <li><Link to="/services/training">Training Academy</Link></li>
            <li><Link to="/services/ai-solutions">AI Agent Solutions</Link></li>
          </ul>
        </div>

        {/* Column 3 */}
        <div className="footer-col">
          <h4 className="footer-heading">Company</h4>
          <ul className="footer-links">
            <li><Link to="/about">About Marc Ellis</Link></li>
            <li><Link to="/methodology">Methodology</Link></li>
            <li><Link to="/jobs">Jobs</Link></li>
            <li><Link to="/contact">Contact</Link></li>
          </ul>
        </div>

        {/* Column 4 */}
        <div className="footer-col">
          <h4 className="footer-heading">Get in touch</h4>
          <ul className="footer-links">
            <li>
              <span className="footer-label">General enquiries — </span>
              <a href="mailto:enquiry@marc-ellis.com">enquiry@marc-ellis.com</a>
            </li>
            <li>
              <span className="footer-label">Training Academy — </span>
              <a href="mailto:academy@marc-ellis.com">academy@marc-ellis.com</a>
            </li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom-container">
        <div className="footer-fine-print">
          <p>© Marc Ellis. All rights reserved. · Built in Dubai.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
