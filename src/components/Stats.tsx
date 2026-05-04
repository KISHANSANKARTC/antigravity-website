import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './Stats.css';

const Stats: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const num1Ref = useRef<HTMLDivElement>(null);
  const num2Ref = useRef<HTMLDivElement>(null);
  const num3Ref = useRef<HTMLDivElement>(null);
  const num4Ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;

    // Animate numbers counting up using a dummy object
    const animateNumber = (element: HTMLElement | null, endValue: number, prefix: string = '', suffix: string = '') => {
      if (!element) return;
      const counter = { val: 0 };
      gsap.to(counter, {
        val: endValue,
        duration: 3, // Slower for more impact
        ease: "power3.out",
        scrollTrigger: {
          trigger: element, // Use the element itself as trigger
          start: "top 85%",
          toggleActions: "play none none reverse"
        },
        onUpdate: () => {
          let displayVal = counter.val;
          if (endValue >= 1000 && endValue < 1000000) {
             // For things like 18.5K
             element.innerText = `${prefix}${(displayVal / 1000).toFixed(1)}K`;
          } else {
            element.innerText = `${prefix}${Math.round(displayVal)}${suffix}`;
          }
        }
      });
    };

    animateNumber(num1Ref.current, 500, '', '+');
    animateNumber(num2Ref.current, 10000000, '', '+'); // 10M+
    animateNumber(num3Ref.current, 4, '', '');
    
    // Fade in text block
    gsap.fromTo(num4Ref.current, 
      { opacity: 0, y: 50 },
      { 
        opacity: 1, 
        y: 0, 
        duration: 1, 
        scrollTrigger: { trigger: sectionRef.current, start: "top 75%" } 
      }
    );

  }, []);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!sectionRef.current) return;
    const { clientX, clientY } = e;
    const { innerWidth, innerHeight } = window;
    const x = (clientX / innerWidth - 0.5) * 20;
    const y = (clientY / innerHeight - 0.5) * 20;
    
    gsap.to('.stats-grid', {
      rotateY: x,
      rotateX: -y,
      duration: 1,
      ease: "power2.out"
    });
  };

  const handleMouseLeave = () => {
    gsap.to('.stats-grid', {
      rotateY: 0,
      rotateX: 0,
      duration: 1.5,
      ease: "power3.out"
    });
  };

  return (
    <section 
      className="section stats-section" 
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <div className="stats-grid-wrapper">
        <div className="stats-grid">
        <div className="stat-block stat-1">
          <div className="stat-number heading-massive" ref={num1Ref}>0</div>
          <div className="stat-label text-mono">CAMPAIGNS DELIVERED</div>
        </div>
        
        <div className="stat-block stat-2">
          <div className="stat-number heading-massive" ref={num2Ref}>0</div>
          <div className="stat-label text-mono">SOCIAL FOLLOWERS</div>
        </div>
        
        <div className="stat-block stat-3">
          <div className="stat-number heading-massive" ref={num3Ref}>0</div>
          <div className="stat-label text-mono">COUNTRIES</div>
        </div>
        
        <div className="stat-block stat-4 text-mono" ref={num4Ref}>
          <div className="locations-title marigold-text">LOCATIONS</div>
          UAE · KSA<br/>
          IRAQ · QATAR
        </div>
        </div>
      </div>
    </section>
  );
};

export default Stats;
