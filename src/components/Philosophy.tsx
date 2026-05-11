import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import './Philosophy.css';

const Philosophy: React.FC = () => {
  const containerRef = useRef<HTMLElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const galleryRef = useRef<HTMLDivElement>(null);
  const bodyRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    if (!textRef.current || !containerRef.current) return;
    
    const lines = textRef.current.querySelectorAll('.phil-line');
    
    // Split lines into characters for more advanced animation
    lines.forEach(line => {
      const text = line.textContent || "";
      line.innerHTML = text.split("").map(char => `<span class="phil-char">${char === " " ? "&nbsp;" : char}</span>`).join("");
    });

    // Animate the large "REDEFINING TECH TALENT" text
    gsap.fromTo('.phil-char', 
      { 
        opacity: 0, 
        y: 60, 
        rotateX: -90,
        skewX: 20
      },
      { 
        opacity: 1,
        y: 0,
        rotateX: 0,
        skewX: 0,
        duration: 1.2, 
        stagger: 0.02, 
        ease: "back.out(1.5)",
        scrollTrigger: {
          trigger: textRef.current,
          start: "top 80%",
        }
      }
    );

    // Animate the body paragraph with a "typing" feel or simple fade
    if (bodyRef.current) {
      gsap.fromTo(bodyRef.current,
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 1.5,
          delay: 0.6,
          ease: "power3.out",
          scrollTrigger: {
            trigger: bodyRef.current,
            start: "top 90%",
          }
        }
      );
    }

    // Animate the philosophy image with a 3D tilt reveal
    if (galleryRef.current) {
      const imageWrapper = galleryRef.current.querySelector('.phil-img');
      gsap.fromTo(imageWrapper, 
        { rotateY: 30, x: 100, opacity: 0, scale: 0.8 },
        { 
          rotateY: 0,
          x: 0,
          opacity: 1, 
          scale: 1,
          duration: 2, 
          ease: "power4.out",
          scrollTrigger: {
            trigger: galleryRef.current,
            start: "top 85%",
          }
        }
      );

      // Add a floating movement to the image
      gsap.to(imageWrapper, {
        y: -15,
        duration: 3,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut"
      });
    }
  }, []);

  return (
    <section 
      className="section philosophy-section" 
      ref={containerRef}
    >
      <div className="phil-top text-mono footer-animate">
        <span className="phil-dot"></span>
        (OUR PHILOSOPHY)
      </div>
      
      <div className="phil-content">
        <div className="phil-left" ref={textRef}>
          <h2 className="heading-medium phil-heading" style={{ fontSize: 'clamp(3rem, 6.5vw, 6.5rem)', lineHeight: '1.05' }}>
            <div className="phil-line"><span className="marigold-text">REDEFINING</span></div>
            <div className="phil-line">TECH</div>
            <div className="phil-line">TALENT.</div>
          </h2>
        </div>
        
        <div className="phil-right">
          <div className="phil-accent-line"></div>
          <p className="phil-body" ref={bodyRef}>
            We work with our partners to streamline their HR, recruitment & Training functions leaving them to focus on what really matters, growing their business and making it a success.
          </p>
          <div className="phil-image-gallery" ref={galleryRef}>
             <div className="phil-img hoverable">
                <img src="/assets/Philosophy.png" alt="Philosophy" />
                <div className="phil-img-overlay"></div>
             </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Philosophy;
