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
        duration: 2,
        ease: "power2.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
        },
        onUpdate: () => {
          let displayVal = counter.val;
          if (endValue >= 1000) {
            displayVal = +(displayVal / 1000).toFixed(1);
          } else {
            displayVal = Math.round(displayVal);
          }
          element.innerText = `${prefix}${displayVal}${suffix}`;
        }
      });
    };

    animateNumber(num1Ref.current, 350, '', '+');
    animateNumber(num2Ref.current, 18500, '', 'K');
    animateNumber(num3Ref.current, 4, '', '');
    
    // We don't animate the countries text block, just fade it in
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

  return (
    <section className="section stats-section" ref={sectionRef}>
      <div className="stats-grid">
        <div className="stat-block stat-1">
          <div className="stat-number heading-massive" ref={num1Ref}>0</div>
          <div className="stat-label text-mono">Campaigns Delivered</div>
        </div>
        
        <div className="stat-block stat-2">
          <div className="stat-number heading-massive" ref={num2Ref}>0</div>
          <div className="stat-label text-mono">Social Followers</div>
        </div>
        
        <div className="stat-block stat-3">
          <div className="stat-number heading-massive" ref={num3Ref}>0</div>
          <div className="stat-label text-mono">Countries</div>
        </div>
        
        <div className="stat-block stat-4 text-mono" ref={num4Ref}>
          UAE · KSA<br/>
          Iraq · Qatar
        </div>
      </div>
    </section>
  );
};

export default Stats;
