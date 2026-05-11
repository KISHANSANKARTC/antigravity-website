import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import './SubPage.css';
import './AwardsPage.css';
import './AwardsFullPage.css';

const awardsData = [
  { year: 'TIARAS UAE 2023', badge: '🏆 WINNER', title: 'The Best Recruitment Company To Work For', quote: null },
  { year: 'TIARAS UAE 2023', badge: '🏆 WINNER', title: 'The Talent Solutions Company of the Year', quote: null },
  { year: 'LEADER AWARD', badge: '🥇 WINNER', title: 'Leader of the Year', quote: '"Judges commended Aws for his investment in establishing a strong team and building an open and supportive culture. His proactive approach to adding value to the business has led to delighting clients and demonstrating impressive growth. A leader with heart."' },
  { year: 'GREAT PLACE TO WORK', badge: '⭐ CERTIFIED', title: 'Best Workplaces in the UAE', quote: null },
  { year: 'GREAT PLACE TO WORK 2022', badge: '⭐ CERTIFIED', title: 'Best Workplaces for Women — Middle East', quote: null },
];

const AwardsPage: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    window.scrollTo(0, 0);
    if (!containerRef.current) return;

    gsap.fromTo('.aw-hero-title', { opacity: 0, y: 80 }, { opacity: 1, y: 0, duration: 1.3, ease: 'power3.out', delay: 0.1 });
    gsap.fromTo('.aw-hero-sub',   { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 1,   ease: 'power3.out', delay: 0.4 });

    containerRef.current.querySelectorAll('.reveal').forEach(el => {
      gsap.fromTo(el, { opacity: 0, y: 50 }, { opacity: 1, y: 0, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 85%' } });
    });

    // Stagger awards list
    gsap.fromTo('.aw-award-row', { opacity: 0, x: -40 }, {
      opacity: 1, x: 0, duration: 0.7, stagger: 0.12, ease: 'power3.out',
      scrollTrigger: { trigger: '.aw-awards-list', start: 'top 80%' }
    });
  }, []);

  return (
    <div className="awards-full-wrap" ref={containerRef}>

      {/* Hero */}
      <section className="aw-hero">
        <div className="aw-hero-bg">
          <div className="aw-orb aw-orb-1" />
          <div className="aw-orb aw-orb-2" />
          {[...Array(6)].map((_,i) => (
            <div key={i} className="aw-trophy-float" style={{ left:`${10+i*15}%`, animationDelay:`${i*0.7}s` }}>🏆</div>
          ))}
        </div>
        <div className="aw-hero-content">
          <span className="text-mono aw-eyebrow">MARC ELLIS — RECOGNITION</span>
          <h1 className="aw-hero-title">AWARDS.</h1>
          <p className="aw-hero-sub">Witness our journey of setting industry standards. Recognized by the world's most prestigious recruitment awarding bodies.</p>
        </div>
      </section>

      {/* Quote */}
      <section className="aw-section aw-philosophy reveal">
        <div className="aw-container">
          <blockquote className="aw-big-quote">
            "We are firm believers that hard work and commitment always pays off. To be recognized by major worldwide awarding bodies is a confirmation that we always do things to the best of our ability."
          </blockquote>
          <p className="aw-quote-attr text-mono">— EVERY SINGLE PERSON IN OUR FAMILY</p>
        </div>
      </section>

      {/* Awards List */}
      <section className="aw-section">
        <div className="aw-container">
          <span className="text-mono marigold-text reveal">OUR ACHIEVEMENTS</span>
          <h2 className="aw-section-title reveal">Award-Winning Excellence</h2>
          <div className="aw-awards-list">
            {awardsData.map((a, i) => (
              <div className="aw-award-row" key={i}>
                <div className="aw-award-left">
                  <span className="aw-award-year text-mono">{a.year}</span>
                  <span className="aw-award-badge">{a.badge}</span>
                </div>
                <div className="aw-award-center">
                  <h3 className="aw-award-title">{a.title}</h3>
                  {a.quote && <p className="aw-award-quote">{a.quote}</p>}
                </div>
                <div className="aw-award-icon">🏅</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="aw-section aw-stats-section reveal">
        <div className="aw-container">
          <div className="aw-stats-row">
            <div className="aw-stat"><span className="aw-stat-num">5+</span><span className="aw-stat-label text-mono">Industry Awards</span></div>
            <div className="aw-stat"><span className="aw-stat-num">ISO</span><span className="aw-stat-label text-mono">9001 / 27001 Certified</span></div>
            <div className="aw-stat"><span className="aw-stat-num">15+</span><span className="aw-stat-label text-mono">Years Excellence</span></div>
            <div className="aw-stat"><span className="aw-stat-num">GPTW</span><span className="aw-stat-label text-mono">Certified</span></div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="aw-cta-section reveal">
        <div className="aw-container">
          <h2 className="aw-cta-title">Partner with an Award-Winning Team.</h2>
          <a href="https://www.marc-ellis.com/contact" target="_blank" rel="noopener noreferrer" className="aw-cta-btn">Get in Touch →</a>
        </div>
      </section>

    </div>
  );
};

export default AwardsPage;
