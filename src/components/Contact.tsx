import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import './Contact.css';

const Contact: React.FC = () => {
  const containerRef = useRef<HTMLElement>(null);
  const textRef = useRef<HTMLHeadingElement>(null);
  const btnRef = useRef<HTMLButtonElement>(null);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!textRef.current) return;
    
    // We use a CSS custom property to pass mouse position to the shader/distortion effect
    const rect = textRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    textRef.current.style.setProperty('--mouse-x', `${x}px`);
    textRef.current.style.setProperty('--mouse-y', `${y}px`);
  };

  const handleBtnEnter = () => {
    if (!btnRef.current) return;
    gsap.to(btnRef.current, { scale: 1.05, duration: 0.3 });
  };

  const handleBtnLeave = () => {
    if (!btnRef.current) return;
    gsap.to(btnRef.current, { scale: 1, duration: 0.3 });
  };

  return (
    <section 
      id="contact" 
      className="section contact-section" 
      ref={containerRef}
      onMouseMove={handleMouseMove}
    >
      <div className="contact-content">
        <h1 
          className="contact-heading heading-massive hoverable" 
          ref={textRef}
          data-text="LET'S BUILD SOMETHING."
        >
          LET'S<br/>
          BUILD<br/>
          SOMETHING.
        </h1>
        
        <div className="contact-info">
          <button 
            className="contact-btn hoverable" 
            ref={btnRef}
            onMouseEnter={handleBtnEnter}
            onMouseLeave={handleBtnLeave}
          >
            START A PROJECT ↗
          </button>
          
          <div className="contact-links">
            <a href="mailto:hello@tdmsquad.com" className="hoverable">hello@tdmsquad.com</a>
            <a href="https://www.tdmsquad.com" className="hoverable">www.tdmsquad.com</a>
          </div>
        </div>
      </div>
      
      <div className="contact-bottom text-mono">
        (DMS) · CREATIVE CONTENT AGENCY · 2025 · UAE
      </div>
    </section>
  );
};

export default Contact;
