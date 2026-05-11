import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import './LogoScroll.css';

const LogoScroll: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const logoRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current || !logoRef.current) return;

    // Horizontal movement across the screen tied to scroll
    gsap.fromTo(logoRef.current, 
      { 
        x: '-40vw', 
        rotationZ: -8,  // Tilt up slightly at start
        rotationY: -15 // Slight 3D banking
      },
      { 
        x: '120vw', 
        rotationZ: 8,   // Tilt down slightly at end
        rotationY: 15,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 6, // Increased from 3 to 6 to make movement exceptionally slow
        }
      }
    );

    // Continuous subtle 3D-like float and hover
    gsap.to(logoRef.current.querySelector('img'), {
      y: -40,
      rotationX: 10, // 3D pitch
      duration: 4,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut'
    });

  }, []);

  return (
    <section className="logo-scroll-section" ref={sectionRef}>
      <div className="scroll-logo-container" ref={logoRef}>
        <img src="/assets/drone-logo.png" alt="Drone Logo" className="scrolling-logo" />
      </div>
      <div className="scroll-track">
      </div>
    </section>
  );
};

export default LogoScroll;
