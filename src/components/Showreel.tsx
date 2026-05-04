import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './Showreel.css';

const Showreel: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const videoWrapperRef = useRef<HTMLDivElement>(null);
  const leftPlaneRef = useRef<HTMLDivElement>(null);
  const rightPlaneRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current || !leftPlaneRef.current || !rightPlaneRef.current) return;

    // Tear effect on scroll
    ScrollTrigger.create({
      trigger: sectionRef.current,
      start: "top center",
      end: "center center",
      scrub: 1,
      animation: gsap.timeline()
        .to(leftPlaneRef.current, { xPercent: -100, ease: "none" }, 0)
        .to(rightPlaneRef.current, { xPercent: 100, ease: "none" }, 0)
    });

  }, []);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!videoWrapperRef.current) return;
    const { clientX, clientY } = e;
    const { innerWidth, innerHeight } = window;
    
    // Calculate rotation (-8 to 8 degrees)
    const rotateX = ((clientY / innerHeight) - 0.5) * -16;
    const rotateY = ((clientX / innerWidth) - 0.5) * 16;
    
    gsap.to(videoWrapperRef.current, {
      rotateX: rotateX * 2, // More intense
      rotateY: rotateY * 2,
      duration: 0.5,
      ease: "power2.out"
    });
    
    // Tilt the whole section slightly
    gsap.to(sectionRef.current, {
      rotateY: rotateY * 0.5,
      rotateX: rotateX * 0.5,
      duration: 0.8,
      ease: "power1.out"
    });
  };

  const handleMouseLeave = () => {
    if (!videoWrapperRef.current) return;
    gsap.to(videoWrapperRef.current, {
      rotateX: 0,
      rotateY: 0,
      duration: 1,
      ease: "power2.out"
    });
  };

  return (
    <section 
      id="work" 
      className="section showreel-section" 
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <div className="showreel-content">
        <div className="showreel-top text-mono">(SHOWREEL 2025)</div>
        
        <div className="video-container-3d" style={{ perspective: '1000px' }}>
          <div className="video-wrapper hoverable" ref={videoWrapperRef}>
            {/* Split Planes for tear effect */}
            <div className="split-plane split-left" ref={leftPlaneRef}></div>
            <div className="split-plane split-right" ref={rightPlaneRef}></div>
            
            <video 
              className="showreel-video"
              autoPlay 
              muted 
              loop 
              playsInline
              poster="/assets/project-1.jpg"
            >
              <source src="https://assets.mixkit.co/videos/preview/mixkit-cinematic-shot-of-a-woman-in-a-field-48564-large.mp4" type="video/mp4" />
            </video>
            
            {/* Progress bar */}
            <div className="progress-bar-container">
              <div className="progress-bar-fill"></div>
            </div>
          </div>
        </div>

        <div className="showreel-bottom">
          <div className="showreel-title heading-large">
            LIGHTS.<br/>
            CAMERA.<br/>
            ACTION.
          </div>
          <div className="showreel-cta hoverable">
            Play Reel ↗
          </div>
        </div>
      </div>
    </section>
  );
};

export default Showreel;
