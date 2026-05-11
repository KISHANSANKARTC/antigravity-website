import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import SectionEyebrow from './SectionEyebrow';
import SectionWatermark from './SectionWatermark';
import './AIFeature.css';

const AIFeature: React.FC = () => {
  const containerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;
    
    const elements = containerRef.current.querySelectorAll('.reveal-ai');
    gsap.fromTo(elements,
      { opacity: 0, scale: 0.95 },
      {
        opacity: 1,
        scale: 1,
        duration: 1.2,
        stagger: 0.2,
        ease: 'power4.out',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 70%'
        }
      }
    );
  }, []);

  return (
    <section className="ai-feature-section page-section" ref={containerRef}>
      <div className="container">
        <div className="ai-content-grid">
          <div className="ai-text">
            <div className="reveal-ai">
              <SectionEyebrow text="Innovation · Onyx" large={true} />
            </div>
            <h2 className="ai-heading reveal-ai">Our AI recruitment platform.</h2>
            <p className="ai-body reveal-ai">
              Marc Ellis was an early mover in applying AI to recruitment. Onyx is our current platform — 
              a voice-first interviewing and shortlisting system that conducts structured competency interviews, 
              ranks candidates against role-specific criteria, and produces shortlists for review by our specialist recruiters. 
              Onyx is part of a broader AI agent practice, where we also build and deploy intelligent automation for our clients.
            </p>
            <div className="reveal-ai">
              <Link to="/services/ai-solutions" className="ai-link">
                Learn about AI Agent Solutions <span className="link-arrow">→</span>
              </Link>
            </div>
          </div>
          <div className="ai-visual reveal-ai hologram-container">
            <img src="/assets/onyx.png" alt="Onyx AI Logo" className="hologram-img" />
          </div>
        </div>
      </div>
    </section>
  );
};


export default AIFeature;
