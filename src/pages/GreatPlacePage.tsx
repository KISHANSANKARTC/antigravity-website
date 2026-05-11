import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import './SubPage.css';
import './GreatPlaceFullPage.css';

const pillars = [
  { tag: 'TRUST', title: 'High-Trust Culture', desc: 'Marc Ellis is a great workplace where employees trust their leaders, have pride in their jobs, and enjoy working around their colleagues.' },
  { tag: 'WOMEN', title: 'Best for Women', desc: 'Great Place to Work Middle East surveyed thousands of female employees to determine the Best Workplaces for Women 2022 — and Marc Ellis was selected.' },
  { tag: 'PRIDE', title: 'Pride in Work', desc: 'The Best Workplaces understand that supporting employees\' well-being improves happiness and retention — and that when they feel valued, they give extra.' },
  { tag: 'GROWTH', title: 'Continuous Development', desc: 'Just as we take care of changing people\'s lives, we work hard to take care of our people through training, mentoring and career progression.' },
  { tag: 'INCLUSION', title: 'Closing the Gender Gap', desc: 'We are constantly working hard to close the gender gap and sustain a high-trust, high-performing culture for all employees — regardless of background.' },
  { tag: 'SERVICE', title: 'HR As a Service', desc: 'If you\'re struggling to create a high-performing culture in your own organization, our "HR As a Service" department is here to help guide you.' },
];

const GreatPlacePage: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    window.scrollTo(0, 0);
    if (!containerRef.current) return;

    gsap.fromTo('.gp-hero-title', { opacity: 0, y: 80 }, { opacity: 1, y: 0, duration: 1.3, ease: 'power3.out', delay: 0.1 });
    gsap.fromTo('.gp-hero-sub',   { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 1,   ease: 'power3.out', delay: 0.4 });

    containerRef.current.querySelectorAll('.reveal').forEach(el => {
      gsap.fromTo(el, { opacity: 0, y: 50 }, { opacity: 1, y: 0, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 85%' } });
    });

    gsap.fromTo('.gp-pillar-card', { opacity: 0, y: 40 }, {
      opacity: 1, y: 0, duration: 0.7, stagger: 0.1, ease: 'power3.out',
      scrollTrigger: { trigger: '.gp-pillars-grid', start: 'top 80%' }
    });
  }, []);

  return (
    <div className="gp-wrap" ref={containerRef}>

      {/* Hero */}
      <section className="gp-hero">
        <div className="gp-hero-bg">
          <div className="gp-orb gp-orb-1" />
          <div className="gp-orb gp-orb-2" />
          <div className="gp-star-field">
            {[...Array(20)].map((_,i)=>(
              <div key={i} className="gp-star" style={{ left:`${Math.random()*100}%`, top:`${Math.random()*100}%`, animationDelay:`${Math.random()*4}s` }} />
            ))}
          </div>
        </div>
        <div className="gp-hero-content">
          <span className="text-mono gp-eyebrow">MARC ELLIS — CULTURE</span>
          <h1 className="gp-hero-title">GREAT PLACE<br/>TO WORK.</h1>
          <p className="gp-hero-sub">Building a high-trust, high-performance culture — certified and recognized across the Middle East.</p>
          <div className="gp-badges reveal">
            <span className="gp-badge">🏆 Best Workplaces UAE</span>
            <span className="gp-badge">⭐ GPTW Certified</span>
            <span className="gp-badge">👩 Best for Women 2022</span>
          </div>
        </div>
      </section>

      {/* Main statement */}
      <section className="gp-section gp-statement reveal">
        <div className="gp-container">
          <blockquote className="gp-quote">
            "Marc Ellis has won the award of 'Best Workplaces in the UAE' by Great Place to Work® Middle East. Always such a pleasure to be acknowledged for all the genuine hard work we put into our workplace."
          </blockquote>
        </div>
      </section>

      {/* Pillars */}
      <section className="gp-section">
        <div className="gp-container">
          <span className="text-mono marigold-text reveal">OUR CULTURE PILLARS</span>
          <h2 className="gp-section-title reveal">What Makes Us Different</h2>
          <div className="gp-pillars-grid">
            {pillars.map((p, i) => (
              <div className="gp-pillar-card" key={i}>
                <span className="text-mono marigold-text gp-pillar-tag">{p.tag}</span>
                <h3 className="gp-pillar-title">{p.title}</h3>
                <p className="gp-pillar-desc">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="gp-section gp-stats reveal">
        <div className="gp-container">
          <div className="gp-stats-row">
            <div className="gp-stat"><span className="gp-stat-num">GPTW</span><span className="gp-stat-label text-mono">Certified</span></div>
            <div className="gp-stat"><span className="gp-stat-num">2022</span><span className="gp-stat-label text-mono">Best for Women</span></div>
            <div className="gp-stat"><span className="gp-stat-num">100%</span><span className="gp-stat-label text-mono">Employee Pride</span></div>
            <div className="gp-stat"><span className="gp-stat-num">UAE</span><span className="gp-stat-label text-mono">Best Workplaces</span></div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="gp-cta-section reveal">
        <div className="gp-container">
          <h2 className="gp-cta-title">Do you have what it takes?</h2>
          <a href="https://www.marc-ellis.com/work-for-us" target="_blank" rel="noopener noreferrer" className="gp-cta-btn">Work for Us →</a>
          <a href="/hr-services" className="gp-cta-secondary">HR As a Service ↗</a>
        </div>
      </section>

    </div>
  );
};

export default GreatPlacePage;
