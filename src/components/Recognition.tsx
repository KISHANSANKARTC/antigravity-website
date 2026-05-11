import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import SectionEyebrow from './SectionEyebrow';
import SectionWatermark from './SectionWatermark';
import './Recognition.css';

const Recognition: React.FC = () => {
  const containerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;
    
    const elements = containerRef.current.querySelectorAll('.reveal-rec');
    gsap.fromTo(elements,
      { opacity: 0, y: 30 },
      {
        opacity: 1,
        y: 0,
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
    <section className="recognition-section page-section" ref={containerRef}>
      <div className="container rec-split-grid">
        <div className="rec-text-column">
          <div className="reveal-rec">
            <SectionEyebrow text="Recognition" large={true} />
          </div>
          <h2 className="rec-heading reveal-rec">Award-winning. 110+ organisations served. Built on results.</h2>
          <p className="rec-body reveal-rec">
            Recognised at the TIARA Recruitment Awards UAE and MENA, named a Best Workplace in the UAE, 
            the Middle East, and for Women. Letters of recommendation available on request.
          </p>
        </div>

        <div className="rec-image-column reveal-rec">
          <div className="rec-img-main">
            <img src="/assets/images/DSC04713.jpg" alt="Marc Ellis Team" />
          </div>
          <div className="rec-img-secondary">
            <img src="/assets/images/DSC04081-8.JPG" alt="Marc Ellis Awards" />
          </div>
        </div>
      </div>
    </section>
  );
};


export default Recognition;
