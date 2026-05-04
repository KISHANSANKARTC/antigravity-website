import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './Portfolio.css';

const projects = [
  {
    id: 1,
    title: "PRODUCTION",
    subtitle: "Commercial / Ad Campaigns / Event Coverage",
    description: "Bringing brands to life through visual and auditory storytelling, crafted with intention.",
    image: "/assets/production.jpg",
    category: "VIDEO"
  },
  {
    id: 2,
    title: "BRANDING",
    subtitle: "Content Strategy / Brand Identity / SM Branding",
    description: "Shaping the foundation of a brand, its identity, positioning, and the story it carries.",
    image: "/assets/branding.jpg",
    category: "STRATEGY"
  },
  {
    id: 3,
    title: "SOCIAL MEDIA",
    subtitle: "SM Management / SM Strategy / Content",
    description: "Building relevance and connection through consistent, on-brand content.",
    image: "/assets/social-media.jpg",
    category: "SOCIAL"
  },
  {
    id: 4,
    title: "WHO WE ARE",
    subtitle: "Brand Storytelling",
    description: "Every brand holds a story. We uncover it and bring it to light with clarity and intention.",
    image: "/assets/who-we-are.jpg",
    category: "AGENCY"
  }
];

const Portfolio: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);
  const [activeSlide, setActiveSlide] = useState(1);

  useEffect(() => {
    if (!sectionRef.current || !scrollContainerRef.current) return;

    const sections = cardsRef.current;
    
    // Horizontal scroll
    const scrollTween = gsap.to(sections, {
      xPercent: -100 * (sections.length - 1),
      ease: "none",
      scrollTrigger: {
        trigger: sectionRef.current,
        pin: true,
        scrub: 1,
        end: () => "+=" + scrollContainerRef.current?.offsetWidth
      }
    });

    // Animate cards on horizontal scroll
    sections.forEach((card, i) => {
      if (!card) return;
      
      // Update counter
      ScrollTrigger.create({
        trigger: card,
        containerAnimation: scrollTween,
        start: "left center",
        end: "right center",
        onEnter: () => setActiveSlide(i + 1),
        onEnterBack: () => setActiveSlide(i + 1)
      });
      
      // 3D rotation based on position
      gsap.fromTo(card,
        { rotateY: 15, z: -100 },
        {
          rotateY: -15, 
          z: -100,
          ease: "none",
          scrollTrigger: {
            trigger: card,
            containerAnimation: scrollTween,
            start: "left right",
            end: "right left",
            scrub: true
          }
        }
      );
    });

  }, []);

  const handleMouseMove = (e: React.MouseEvent, card: HTMLDivElement | null) => {
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    
    const rotateX = ((y - centerY) / centerY) * -8;
    const rotateY = ((x - centerX) / centerX) * 8;

    gsap.to(card.querySelector('.project-card-inner'), {
      rotateX,
      rotateY,
      scale: 1.03,
      duration: 0.5,
      ease: "power2.out"
    });
  };

  const handleMouseLeave = (card: HTMLDivElement | null) => {
    if (!card) return;
    gsap.to(card.querySelector('.project-card-inner'), {
      rotateX: 0,
      rotateY: 0,
      scale: 1,
      duration: 0.5,
      ease: "power2.out"
    });
  };

  return (
    <section className="section portfolio-section" ref={sectionRef}>
      <div className="portfolio-header">
        <div className="text-mono">[SELECTED WORK]</div>
        <div className="text-mono marigold-text">{String(Math.min(activeSlide, 4)).padStart(2, '0')} / 04</div>
      </div>
      
      <div className="portfolio-scroll-container" ref={scrollContainerRef}>
        {projects.map((project, i) => (
          <div 
            className="project-card-wrapper" 
            key={project.id}
            ref={el => cardsRef.current[i] = el}
          >
            <div 
              className="project-card hoverable"
              onMouseMove={(e) => handleMouseMove(e, cardsRef.current[i])}
              onMouseLeave={() => handleMouseLeave(cardsRef.current[i])}
            >
              <div className="project-card-inner">
                {/* Simulated 3D Plane */}
                <div className="project-image-placeholder">
                  <img src={project.image} alt={project.title} />
                  <div className="card-accent-corner"></div>
                </div>
                
                <div className="project-info">
                  <div className="project-name">{project.title}</div>
                  <div className="project-meta text-mono">
                    {project.subtitle} · {project.category}
                  </div>
                  <div className="project-description">{project.description}</div>
                </div>
              </div>
            </div>
          </div>
        ))}
        
        {/* Final CTA Card */}
        <div 
          className="project-card-wrapper cta-card-wrapper" 
          ref={el => cardsRef.current[4] = el}
        >
          <div className="cta-card hoverable">
            <h2 className="heading-large">YOUR BRAND.<br/>NEXT. →</h2>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
