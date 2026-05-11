import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import './StatsBand.css';

const StatsBand: React.FC = () => {
  const bandRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!bandRef.current) return;
    
    const items = bandRef.current.querySelectorAll('.band-item');
    gsap.fromTo(items,
      { opacity: 0, y: 20 },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        stagger: 0.15,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: bandRef.current,
          start: 'top 85%'
        }
      }
    );
  }, []);

  return (
    <section className="stats-band-section page-section" ref={bandRef}>
      <div className="band-container">
        <div className="band-item">
          <span className="band-number">110+</span>
          <span className="band-label text-mono">CLIENTS TRUST OUR SERVICES</span>
        </div>
        <div className="band-divider"></div>
        <div className="band-item">
          <span className="band-number">2,600+</span>
          <span className="band-label text-mono">RESOURCES ONBOARDED</span>
        </div>
        <div className="band-divider"></div>
        <div className="band-item">
          <span className="band-number">120,000+</span>
          <span className="band-label text-mono">HOURS OF MANPOWER SAVED</span>
        </div>
        <div className="band-divider"></div>
        <div className="band-item">
          <span className="band-number">100+</span>
          <span className="band-label text-mono">YEARS OF EXPERTISE</span>
        </div>
      </div>
    </section>
  );
};

export default StatsBand;
