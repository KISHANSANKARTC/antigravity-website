import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './MoreSection.css';

gsap.registerPlugin(ScrollTrigger);

const MoreSection: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const ctx = gsap.context(() => {
      const items = gsap.utils.toArray('.more-item');
      const texts = gsap.utils.toArray('.more-text');

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: container,
          start: 'top top',
          end: '+=400%', // Lots of scroll room for the full animation
          pin: true,
          scrub: 1,
        }
      });

      // 1. Initial 3D entrance of "M O R E" (they come in sequentially)
      tl.from(items, {
        y: 150,
        rotationX: -90,
        opacity: 0,
        duration: 1.5,
        stagger: 0.3,
        ease: 'power3.out'
      });
      
      // 2. Expand words one by one as the user scrolls
      tl.to(texts, {
        maxWidth: '2000px',
        opacity: 1,
        paddingLeft: '3rem',
        duration: 2,
        stagger: 0.8,
        ease: 'power2.inOut'
      }, "+=0.5");

      // 3. Shift the whole container to the left slightly so it remains balanced
      tl.to('.more-content', {
        x: '-25vw',
        duration: tl.duration(),
        ease: 'none'
      }, 0);
      
    }, container);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="more-section-container">
      <div className="more-content">
        <div className="more-item">
          <span className="more-letter">M</span>
          <span className="more-text">— Managed Services</span>
        </div>
        <div className="more-item">
          <span className="more-letter">O</span>
          <span className="more-text">— Outsourcing</span>
        </div>
        <div className="more-item">
          <span className="more-letter">R</span>
          <span className="more-text">— Recruitment</span>
        </div>
        <div className="more-item">
          <span className="more-letter">E</span>
          <span className="more-text">— Empowerment</span>
        </div>
      </div>
    </div>
  );
};

export default MoreSection;
