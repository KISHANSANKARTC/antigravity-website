import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './Navigation.css';

const Navigation: React.FC = () => {
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const nav = navRef.current;
    if (!nav) return;

    ScrollTrigger.create({
      start: 'top -50',
      end: 99999,
      toggleClass: {className: 'nav-scrolled', targets: nav}
    });
  }, []);

  return (
    <nav ref={navRef} className="navigation">
      <div className="nav-left">
        <a href="#hero" className="logo">
          <svg viewBox="0 0 100 100" className="logo-svg">
            {/* The V-notch M custom shape placeholder */}
            <path d="M10,90 L10,10 L30,10 L50,50 L70,10 L90,10 L90,90 L70,90 L70,40 L50,80 L30,40 L30,90 Z" fill="currentColor"/>
          </svg>
          <span>DMS</span>
        </a>
      </div>
      <div className="nav-right text-mono">
        <a href="#work" className="nav-link hoverable">WORK</a>
        <span className="dot">·</span>
        <a href="#services" className="nav-link hoverable">SERVICES</a>
        <span className="dot">·</span>
        <a href="#contact" className="nav-link hoverable">CONTACT</a>
      </div>
    </nav>
  );
};

export default Navigation;
