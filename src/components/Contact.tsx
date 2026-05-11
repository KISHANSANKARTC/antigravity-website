import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import SectionWatermark from './SectionWatermark';
import './Contact.css';

const Contact: React.FC = () => {
  const containerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const elements = containerRef.current.querySelectorAll('.reveal-contact');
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
          start: 'top 80%',
        }
      }
    );
  }, []);

  return (
    <section id="contact" className="closing-cta-section page-section" ref={containerRef}>
      <div className="container">
        <div className="cta-box">
          <h2 className="cta-heading reveal-contact">Get in touch.</h2>
          <p className="cta-body reveal-contact">
            Send us a brief, a vacancy or a question. The right team will pick it up.
          </p>
          <div className="reveal-contact">
            <Link to="/contact" className="btn-primary">
              Contact us
              <span className="btn-arrow">→</span>
            </Link>
          </div>
        </div>
      </div>
      
    </section>
  );
};


export default Contact;
