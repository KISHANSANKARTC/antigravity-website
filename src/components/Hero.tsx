import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import './Hero.css';

const Hero: React.FC = () => {
  const containerRef = useRef<HTMLElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!textRef.current) return;
    
    const lines = textRef.current.querySelectorAll('.reveal-text');
    
    gsap.fromTo(lines, 
      { y: 100, opacity: 0 },
      { 
        y: 0, 
        opacity: 1, 
        duration: 1.2, 
        stagger: 0.08, 
        ease: "power4.out",
        delay: 0.5
      }
    );
  }, []);

  return (
    <section id="hero" className="section hero-section" ref={containerRef}>
      <div className="hero-background-overlay"></div>
      <div className="hero-top-bar">
        <div className="hero-top-left">
          <img src="/assets/logo.png" alt="DMS Logo" className="hero-logo-img" />
          <div className="dms-subtitle">creative content agency.</div>
        </div>
        <div className="hero-top-right">
          <a href="https://www.tdmsquad.com" className="hoverable">www.tdmsquad.com</a>
        </div>
      </div>

      <div className="hero-center" ref={textRef}>
        <div className="overflow-hidden">
          <h1 className="heading-massive reveal-text">WE DO THE</h1>
        </div>
        <div className="overflow-hidden">
          <h1 className="heading-massive reveal-text">STORYTELLING</h1>
        </div>
        <div className="overflow-hidden">
          <h1 className="heading-massive reveal-text">FOR YOUR</h1>
        </div>
        <div className="overflow-hidden">
          <h1 className="heading-massive reveal-text brand-italic">Brand.</h1>
        </div>
      </div>

      <div className="hero-bottom-bar text-mono">
        <div className="hero-bottom-left">
          (SCROLL TO EXPLORE) <span className="marigold-text">[001]</span>
        </div>
        <div className="hero-bottom-right">
          UAE · KSA · IRAQ · QATAR
        </div>
      </div>
    </section>
  );
};

export default Hero;
