import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import './Showreel.css';

const Showreel: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;

    // Powerful Title Animation
    if (titleRef.current) {
      gsap.fromTo(titleRef.current, 
        { y: 100, opacity: 0, skewY: 7 },
        { 
          y: 0, 
          opacity: 1, 
          skewY: 0,
          duration: 1.5,
          ease: "power4.out",
          scrollTrigger: {
            trigger: titleRef.current,
            start: "top 85%",
          }
        }
      );
    }

    // Staggered Info Animation
    if (textRef.current) {
      gsap.fromTo(textRef.current.children, 
        { y: 60, opacity: 0 },
        { 
          y: 0, 
          opacity: 1, 
          stagger: 0.2, 
          duration: 1.2,
          ease: "expo.out", 
          scrollTrigger: {
            trigger: textRef.current,
            start: "top 80%",
          }
        }
      );
    }

  }, []);

  return (
    <section 
      id="about" 
      className="section intro-text-section" 
      ref={sectionRef}
    >
      <div className="intro-text-content">
        <div className="showreel-bottom">
          <div className="showreel-title heading-large" ref={titleRef}>
            TALENT.<br/>
            TECHNOLOGY.<br/>
            FUTURE.
          </div>
          <div className="showreel-info" ref={textRef}>
            <h2 className="info-title">Get to Know Marc Ellis</h2>
            <p className="info-desc">
              Marc Ellis is an award-winning HR, Recruitment, Outsourcing and Training Corporation serving forward-thinking local & international organisations. We work with our partners to streamline their HR, recruitment & Training functions — leaving them free to focus on what really matters: growing their business and making it a success.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Showreel;
