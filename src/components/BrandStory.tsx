import React, { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './BrandStory.css';

gsap.registerPlugin(ScrollTrigger);

const BrandStory: React.FC = () => {
  const mapRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!mapRef.current || !containerRef.current) return;

    // 3D Map reveal and tilt
    gsap.fromTo(mapRef.current,
      { 
        rotateX: 10, 
        rotateY: -10,
        scale: 0.8,
        opacity: 0,
        z: -100
      },
      {
        rotateX: 35, 
        rotateY: 10,
        scale: 1.5,
        opacity: 1,
        z: 0,
        ease: "power2.out",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: 1,
        }
      }
    );

    // Staggered text reveal
    if (contentRef.current) {
      const children = contentRef.current.children;
      gsap.fromTo(children,
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1.5,
          stagger: 0.3,
          ease: "power3.out",
          scrollTrigger: {
            trigger: contentRef.current,
            start: "top 85%",
          }
        }
      );
    }
  }, []);

  return (
    <section className="brand-story-section" ref={containerRef}>
      <div className="brand-story-container">
        <div className="brand-story-3d-wrapper">
          <div 
            ref={mapRef}
            className="story-map-3d" 
            style={{ 
              backgroundImage: 'url("/assets/map.png")',
              backgroundSize: 'contain',
              backgroundRepeat: 'no-repeat',
              backgroundPosition: 'center',
              width: '100%',
              height: '100%'
            }}
          />
          
          {/* Decorative floating labels */}
          <div className="map-label label-uae text-mono">UAE · HUB</div>
          <div className="map-label label-ksa text-mono">KSA · EXPANSION</div>
          <div className="map-label label-qatar text-mono">QATAR · REACH</div>
        </div>
        
        <div className="brand-story-content" ref={contentRef}>
          <p className="story-text-primary">
            From recruiting top talent to providing cutting-edge training programs 
            and optimizing HR operations, we are your trusted partner.
          </p>
          <div className="story-divider"></div>
          <p className="story-text-secondary">
            Discover a world of opportunities in the<br/>
            <span className="location-highlight">UAE and KSA</span>
          </p>
        </div>
      </div>
    </section>
  );
};

export default BrandStory;
