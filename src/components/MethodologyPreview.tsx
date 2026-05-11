import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import SectionEyebrow from './SectionEyebrow';
import SectionWatermark from './SectionWatermark';
import './MethodologyPreview.css';

const MethodologyPreview: React.FC = () => {
  const containerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;
    
    const elements = containerRef.current.querySelectorAll('.reveal-meth');
    gsap.fromTo(elements,
      { opacity: 0, x: -30 },
      {
        opacity: 1,
        x: 0,
        duration: 1,
        stagger: 0.2,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 75%'
        }
      }
    );
  }, []);

  return (
    <section className="methodology-preview-section page-section" ref={containerRef}>
      <div className="container">
        <div className="meth-grid">
          <div className="meth-text">
            <div className="reveal-meth">
              <SectionEyebrow text="How we attract talent" large={true} />
            </div>
            <h2 className="meth-heading reveal-meth">Six channels. One methodology.</h2>
            <p className="meth-body reveal-meth">
              Our talent attraction is built across six channels working in parallel — 
              anchored by a CRM with over 500,000 candidates, and a team of recruiters specialising by domain.
            </p>
            <div className="reveal-meth">
              <Link to="/methodology" className="meth-link">
                Read the full methodology <span className="link-arrow">→</span>
              </Link>
            </div>
          </div>
          
          <div className="meth-image reveal-meth">
             <div className="meth-image-container reveal-img-container">
                <img src="/assets/marcellis-2.JPG" alt="Methodology" className="reveal-img" />

             </div>
          </div>
        </div>
      </div>
    </section>
  );
};


export default MethodologyPreview;
