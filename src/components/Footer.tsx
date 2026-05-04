import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import './Footer.css';

const Footer: React.FC = () => {
  const tickerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!tickerRef.current) return;
    
    const ticker = tickerRef.current;
    const content = ticker.querySelector('.ticker-content');
    
    if (!content) return;

    // Duplicate content for seamless loop
    const clone = content.cloneNode(true);
    ticker.appendChild(clone);

    gsap.to([content, clone], {
      xPercent: -100,
      repeat: -1,
      duration: 30,
      ease: "none"
    });
  }, []);

  return (
    <footer className="footer-section">
      <div className="footer-ticker" ref={tickerRef}>
        <div className="ticker-content">
          <span className="ticker-item">DIGITAL MARKETING SQUAD</span>
          <span className="ticker-item">·</span>
          <span className="ticker-item">STORYTELLING FOR YOUR BRAND</span>
          <span className="ticker-item">·</span>
          <span className="ticker-item">UAE · KSA · QATAR · IRAQ</span>
          <span className="ticker-item">·</span>
        </div>
      </div>

      <div className="footer-main">
        <div className="footer-brand">
          <h2 className="heading-massive footer-title">DMS.</h2>
          <p className="text-mono footer-tagline">extraordinary creative agency.</p>
        </div>

        <div className="footer-links-container">
          <div className="footer-col">
            <div className="text-mono col-title">SOCIALS</div>
            <a href="#" className="hoverable">Instagram</a>
            <a href="#" className="hoverable">LinkedIn</a>
            <a href="#" className="hoverable">Twitter</a>
          </div>
          <div className="footer-col">
            <div className="text-mono col-title">CONTACT</div>
            <a href="mailto:hello@tdmsquad.com" className="hoverable">hello@tdmsquad.com</a>
            <a href="https://www.tdmsquad.com" className="hoverable">www.tdmsquad.com</a>
          </div>
        </div>
      </div>

      <div className="footer-bottom text-mono">
        <div className="footer-copy">© 2025 DMS — ALL RIGHTS RESERVED.</div>
        <div className="footer-credits">DESIGNED BY ANTIGRAVITY</div>
      </div>
    </footer>
  );
};

export default Footer;
