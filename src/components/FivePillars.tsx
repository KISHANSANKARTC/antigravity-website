import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import './FivePillars.css';

const pillars = [
  { id: "01", title: "Leadership", desc: "Become an effective leader with the skills to inspire and motivate your team.", icon: "⚡" },
  { id: "02", title: "Emotional Intelligence", desc: "Understand and manage emotions to improve communication and relationships.", icon: "🧠" },
  { id: "03", title: "Digital Literacy", desc: "Gain essential digital skills to navigate and utilise modern technology.", icon: "💻" },
  { id: "04", title: "Professional Development", desc: "Enhance your career with targeted training and practical exercises.", icon: "🚀" },
  { id: "05", title: "Business Skills", desc: "Develop key business skills like project management and effective communication.", icon: "📊" },
];

const FivePillars: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const cards = containerRef.current.querySelectorAll('.pillar-card');
    
    gsap.fromTo(cards,
      { opacity: 0, y: 50, rotateX: -15, scale: 0.9 },
      {
        opacity: 1,
        y: 0,
        rotateX: 0,
        scale: 1,
        duration: 1.2,
        stagger: 0.2,
        ease: 'power4.out',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 75%',
        }
      }
    );
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>, card: HTMLDivElement) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = ((y - centerY) / centerY) * -10;
    const rotateY = ((x - centerX) / centerX) * 10;

    gsap.to(card, {
      rotateX,
      rotateY,
      duration: 0.5,
      ease: 'power2.out'
    });
  };

  const handleMouseLeave = (card: HTMLDivElement) => {
    gsap.to(card, {
      rotateX: 0,
      rotateY: 0,
      duration: 0.5,
      ease: 'power2.out'
    });
  };

  return (
    <div className="pillars-container" ref={containerRef}>
      <div className="pillars-grid">
        {pillars.map((p, i) => (
          <div 
            key={p.id} 
            className="pillar-card"
            onMouseMove={(e) => handleMouseMove(e, e.currentTarget)}
            onMouseLeave={(e) => handleMouseLeave(e.currentTarget)}
          >
            <div className="pillar-inner">
              <div className="pillar-number text-mono">{p.id}</div>
              <div className="pillar-icon">{p.icon}</div>
              <h3 className="pillar-title">{p.title}</h3>
              <p className="pillar-desc">{p.desc}</p>
              <div className="pillar-glow" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FivePillars;
