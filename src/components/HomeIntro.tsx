import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import SectionEyebrow from './SectionEyebrow';
import SectionWatermark from './SectionWatermark';
import './HomeIntro.css';

const HomeIntro: React.FC = () => {
  const containerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;
    
    const reveals = containerRef.current.querySelectorAll('.reveal-intro');
    gsap.fromTo(reveals,
      { opacity: 0, y: 40 },
      {
        opacity: 1,
        y: 0,
        duration: 1.2,
        stagger: 0.2,
        ease: 'power4.out',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 70%',
        }
      }
    );

    // Image reveal animation
    gsap.fromTo('.intro-image-container',
      { clipPath: 'inset(0 100% 0 0)' },
      {
        clipPath: 'inset(0 0% 0 0)',
        duration: 1.5,
        ease: 'power4.inOut',
        scrollTrigger: {
          trigger: '.intro-image-container',
          start: 'top 80%'
        }
      }
    );
  }, []);

  return (
    <section className="home-intro-section page-section" ref={containerRef}>
      <div className="container">
        <div className="intro-grid">
          <div className="intro-text">
            <div className="reveal-intro">
              <SectionEyebrow text="Marc Ellis · Established in Dubai" large={true} />
            </div>
            <h1 className="home-h1 reveal-intro">Strategic talent partner for technology.</h1>
            
            <p className="home-subheadline reveal-intro">
              A people-centric organisation dedicated to attracting, retaining and training talent, 
              and executing projects across the technology, digital and cybersecurity fields. 
              Trusted by clients across the UAE, Saudi Arabia and Qatar.
            </p>
            <div className="reveal-intro">
              <Link to="/contact" className="btn-primary">
                Speak to the team
                <span className="btn-arrow">→</span>
              </Link>
            </div>
          </div>
          
          <div className="intro-image-side reveal-intro">
            <div className="intro-image-container reveal-img-container">
              <img src="/assets/marcellis-1.png" alt="Marc Ellis Team" className="reveal-img" />

            </div>
          </div>
        </div>
      </div>
    </section>
  );
};


export default HomeIntro;
