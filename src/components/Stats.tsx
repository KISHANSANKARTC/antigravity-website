import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import SectionWatermark from './SectionWatermark';
import SectionEyebrow from './SectionEyebrow';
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
          if (endValue >= 1000000) {
            element.innerText = `${prefix}${(displayVal / 1000000).toFixed(1)}M${suffix}`;
          } else if (endValue >= 1000) {
            element.innerText = `${prefix}${(displayVal / 1000).toFixed(0)}K${suffix}`;
          } else {
            element.innerText = `${prefix}${Math.round(displayVal)}${suffix}`;
          }
        }
      });
    };

    animateNumber(num1Ref.current, 110, '', '+');
    animateNumber(num2Ref.current, 2600, '', '+');
    animateNumber(num3Ref.current, 120000, '', '+');
    animateNumber(num4Ref.current, 100, '', '+');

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
      className="section stats-section page-section" 
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <div className="stats-grid-wrapper">
        <div className="stats-grid">
        <div className="stat-block stat-1">
          <div className="stat-number heading-massive" ref={num1Ref}>0</div>
          <div className="stat-label text-mono">CLIENTS TRUST OUR SERVICES</div>
        </div>
        
        <div className="stat-block stat-2">
          <div className="stat-number heading-massive" ref={num2Ref}>0</div>
          <div className="stat-label text-mono">SUCCESSFUL RESOURCES ONBOARDED</div>
        </div>
        
        <div className="stat-block stat-3">
          <div className="stat-number heading-massive" ref={num3Ref}>0</div>
          <div className="stat-label text-mono">HOURS OF MANPOWER SAVED</div>
        </div>
        
        <div className="stat-block stat-4">
          <div className="stat-number heading-massive" ref={num4Ref}>0</div>
          <div className="stat-label text-mono">YEARS OF COMBINED EXPERTISE</div>
        </div>
        </div>
      </div>
      </div>
    </section>
  );
};


export default Stats;
