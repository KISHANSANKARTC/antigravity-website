import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import './FeaturedOn.css';

const featuredLogos = [
  "/assets/featured/Al-Arabiya.jpeg",
  "/assets/featured/Arabian-Business.jpeg",
  "/assets/featured/DatatechVibe.jpeg",
  "/assets/featured/Dubai-one.jpeg",
  "/assets/featured/Flipboard.jpeg",
  "/assets/featured/GCC.jpeg",
  "/assets/featured/ITPnet-1.jpeg",
  "/assets/featured/arab-news-1.jpeg",
  "/assets/featured/dubaieye.jpeg",
  "/assets/featured/gulf-news-1.jpeg",
  "/assets/featured/khaleej-times.jpeg",
  "/assets/featured/the-national.jpeg",
  "/assets/featured/zawya.jpeg"
];

const FeaturedOn: React.FC = () => {
  const marqueeRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!marqueeRef.current || !titleRef.current) return;
    
    // Title Animation: Letter reveal with stagger and rotation
    const lines = titleRef.current.querySelectorAll('.title-line');
    lines.forEach((line: any) => {
      const text = line.innerText;
      line.innerHTML = text.split('').map((char: string) => 
        `<span class="char" style="display: inline-block; transform-origin: center bottom;">${char === ' ' ? '&nbsp;' : char}</span>`
      ).join('');
      
      gsap.fromTo(line.querySelectorAll('.char'),
        { opacity: 0, y: 40, rotateX: -90, scale: 0.8 },
        { 
          opacity: 1, 
          y: 0, 
          rotateX: 0,
          scale: 1,
          stagger: 0.03, 
          duration: 1.2, 
          ease: 'expo.out',
          scrollTrigger: {
            trigger: line,
            start: 'top 90%'
          }
        }
      );
    });

    // Marquee: Ultra-smooth Left to Right, starting from left end
    const m = marqueeRef.current;
    const scrollWidth = m.scrollWidth;
    gsap.set(m, { x: `-${scrollWidth / 2}px` }); // Start from left
    
    gsap.to(m, {
      x: '0px',
      duration: 40,
      ease: "none",
      repeat: -1,
    });
  }, []);



  return (
    <section className="featured-on-section page-section">
      <div className="featured-container">
        <div className="featured-title-wrap" ref={titleRef}>
          <span className="title-line text-mono">FEATURED</span>
          <span className="title-line text-mono">ON</span>
        </div>
        
        <div className="marquee-wrapper">
          <div className="marquee-content" ref={marqueeRef}>
            {[...featuredLogos, ...featuredLogos].map((logo, index) => (
              <div className="logo-item" key={index}>
                <img src={logo} alt="Featured Brand" />
                <div className="logo-glow"></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};



export default FeaturedOn;
