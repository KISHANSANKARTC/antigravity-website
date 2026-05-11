import React, { useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './Navigation.css';

const Navigation: React.FC = () => {
  const navRef = useRef<HTMLElement>(null);
  const location = useLocation();

  useEffect(() => {
    const nav = navRef.current;
    if (!nav) return;

    // Refresh ScrollTrigger for the new page
    ScrollTrigger.refresh();

    const st = ScrollTrigger.create({
      start: 'top -100', // Trigger after 100px of scroll
      end: 99999,
      toggleClass: { className: 'nav-visible', targets: nav }
    });

    // Detect light sections to change text color across the UI
    const lightSections = document.querySelectorAll('.light-section');
    const sectionTriggers: ScrollTrigger[] = [];
    
    lightSections.forEach((section) => {
      const trigger = ScrollTrigger.create({
        trigger: section,
        start: 'top 50px',
        end: 'bottom 50px',
        onEnter: () => document.body.classList.add('light-mode'),
        onLeave: () => document.body.classList.remove('light-mode'),
        onEnterBack: () => document.body.classList.add('light-mode'),
        onLeaveBack: () => document.body.classList.remove('light-mode'),
      });
      sectionTriggers.push(trigger);
    });

    return () => {
      st.kill();
      sectionTriggers.forEach(t => t.kill());
      document.body.classList.remove('light-mode');
    };
  }, [location.pathname]); // Re-run on every route change

  return (
    <nav ref={navRef} className="main-navigation">
      <Link to="/about"       className="nav-item">About</Link>
      <Link to="/services"    className="nav-item">Services</Link>
      <Link to="/methodology" className="nav-item">Methodology</Link>
      <Link to="/jobs"        className="nav-item">Jobs</Link>
      <Link to="/contact"     className="nav-item nav-item-cta">Contact</Link>
    </nav>
  );
};

export default Navigation;
