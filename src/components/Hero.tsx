import React, { useRef } from 'react';
import './Hero.css';

const Hero: React.FC = () => {
  const containerRef = useRef<HTMLElement>(null);

  return (
    <section id="hero" className="section hero-section" ref={containerRef}>
      <div className="hero-logo-container">
        <img src="/assets/Work.png" alt="Great Place to Work" className="hero-logo-secondary" />
      </div>
    </section>
  );
};

export default Hero;
