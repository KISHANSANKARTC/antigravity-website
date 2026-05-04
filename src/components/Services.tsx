import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './Services.css';

const servicesData = [
  {
    id: "01",
    title: "SOCIAL\nMEDIA\nSTRATEGY.",
    desc: "We craft content that moves culture forward.",
    shapeType: "cube"
  },
  {
    id: "02",
    title: "VIDEO\nPRODUCTION.",
    desc: "Cinematic storytelling for the modern brand.",
    shapeType: "reel"
  },
  {
    id: "03",
    title: "PHOTO\nSHOOT.",
    desc: "Editorial excellence and high-contrast imagery.",
    shapeType: "prism"
  },
  {
    id: "04",
    title: "BRANDING\n& CGI.",
    desc: "Immersive identities and digital realities.",
    shapeType: "cgi"
  }
];

const Services: React.FC = () => {
  const containerRef = useRef<HTMLElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    if (!containerRef.current) return;
    
    // We create a ScrollTrigger that pins the container
    // and animates the cards sequentially.
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top top",
        end: "+=400%", // 4 cards
        pin: true,
        scrub: 1,
      }
    });

    cardsRef.current.forEach((card, i) => {
      if (!card || i === 0) return; // Skip first card
      
      const prevCard = cardsRef.current[i - 1];
      
      // Page flip effect
      tl.to(prevCard, {
        rotateY: -90,
        opacity: 0,
        z: -500,
        transformOrigin: "left center",
        ease: "power2.inOut"
      }, `label${i}`)
      .fromTo(card, 
        { rotateY: 90, opacity: 0, z: -500 },
        { rotateY: 0, opacity: 1, z: 0, transformOrigin: "right center", ease: "power2.inOut" },
        `label${i}`
      );
    });

    // We dispatch custom events so the 3D scene knows which service is active
    ScrollTrigger.create({
      trigger: containerRef.current,
      start: "top top",
      end: "+=400%",
      onUpdate: (self) => {
        const index = Math.floor(self.progress * 4);
        const clampedIndex = Math.min(3, Math.max(0, index));
        window.dispatchEvent(new CustomEvent('serviceChange', { detail: clampedIndex }));
      }
    });

  }, []);

  return (
    <section id="services" className="section services-section" ref={containerRef}>
      <div className="services-container">
        {servicesData.map((service, i) => (
          <div 
            className="service-card" 
            key={service.id}
            ref={el => cardsRef.current[i] = el}
            style={{ zIndex: servicesData.length - i }}
          >
            <div className="service-left">
              <div className="text-mono">[{service.id}/04]</div>
              <h2 className="heading-large whitespace-pre-line">{service.title}</h2>
              <p className="service-desc">{service.desc}</p>
              <div className="service-cta hoverable">Explore ↗</div>
            </div>
            <div className="service-right">
              {/* 3D objects are rendered in the global Canvas layer based on active service */}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Services;
