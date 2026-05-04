import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './Philosophy.css';

const Philosophy: React.FC = () => {
  const containerRef = useRef<HTMLElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const lettersRef = useRef<(HTMLSpanElement | null)[]>([]);

  useEffect(() => {
    if (!textRef.current) return;
    
    const lines = textRef.current.querySelectorAll('.phil-line');
    
    ScrollTrigger.create({
      trigger: containerRef.current,
      start: "top 70%",
      animation: gsap.fromTo(lines, 
        { clipPath: "inset(0 100% 0 0)" },
        { 
          clipPath: "inset(0 0% 0 0)", 
          duration: 1.5, 
          stagger: 0.12, 
          ease: "power4.out" 
        }
      )
    });
  }, []);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!textRef.current) return;
    
    const { clientX, clientY } = e;
    const { innerWidth, innerHeight } = window;
    
    const xPos = (clientX / innerWidth - 0.5) * 2;
    const yPos = (clientY / innerHeight - 0.5) * 2;
    
    // Animate letters slightly in Z space for a 3D text effect
    lettersRef.current.forEach((letter, i) => {
      if (!letter) return;
      const depth = (i % 3) * 5; // varying depth
      gsap.to(letter, {
        x: xPos * depth,
        y: yPos * depth,
        duration: 0.5,
        ease: "power2.out"
      });
    });
  };

  const handleMouseLeave = () => {
    lettersRef.current.forEach(letter => {
      if (!letter) return;
      gsap.to(letter, { x: 0, y: 0, duration: 1, ease: "power2.out" });
    });
  };

  const renderTextWithDepth = (text: string) => {
    return text.split('').map((char, i) => (
      <span 
        key={i} 
        ref={el => {
          if (el) lettersRef.current.push(el);
        }}
        style={{ display: 'inline-block' }}
      >
        {char === ' ' ? '\u00A0' : char}
      </span>
    ));
  };

  return (
    <section 
      className="section philosophy-section" 
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <div className="phil-top text-mono">(OUR PHILOSOPHY)</div>
      
      <div className="phil-content">
        <div className="phil-left" ref={textRef}>
          <h2 className="heading-large phil-heading">
            <div className="phil-line">{renderTextWithDepth("WE DON'T")}</div>
            <div className="phil-line">{renderTextWithDepth("JUST CREATE")}</div>
            <div className="phil-line">{renderTextWithDepth("CONTENT.")}</div>
            <div className="phil-line">{renderTextWithDepth("WE BUILD")}</div>
            <div className="phil-line">{renderTextWithDepth("LEGACIES.")}</div>
          </h2>
        </div>
        
        <div className="phil-right">
          <p className="phil-body">
            Digital Marketing Squad goes beyond campaigns. We are the storytellers behind the brands that define culture across the Middle East.
          </p>
          <div className="phil-image-gallery">
             <div className="phil-img hoverable"><img src="/assets/phil-1.jpg" alt="Phil 1" /></div>
             <div className="phil-img hoverable"><img src="/assets/phil-2.jpg" alt="Phil 2" /></div>
             <div className="phil-img hoverable"><img src="/assets/phil-3.jpg" alt="Phil 3" /></div>
          </div>
        </div>
      </div>
      
      <div className="phil-bottom text-mono">
        <span>(FOUNDED IN THE UAE)</span>
        <span className="dot">·</span>
        <span>(OPERATING REGIONALLY)</span>
      </div>
    </section>
  );
};

export default Philosophy;
