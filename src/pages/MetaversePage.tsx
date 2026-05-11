import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import './SubPage.css';
import './MetaversePage.css';

const features = [
  { tag: 'DIGITAL JOB HUB', title: 'Candidate Pool of 400M+', desc: 'There are currently more than 400 million active metaverse global users, giving us a huge potential candidate pool that isn\'t easily accessible using traditional methods.' },
  { tag: 'INNOVATION', title: 'Interactive Job Descriptions', desc: 'Innovatively, job descriptions will become more interactive and listed virtually — giving candidates an immersive insight into the role before they even apply.' },
  { tag: 'BLOCKCHAIN', title: 'Secure CV Technology', desc: 'Technologies such as blockchain will help safely contain candidates\' CVs and details concerning their reference list, educational background and skillset portfolio.' },
  { tag: 'VR INTERVIEWS', title: 'Virtual Office Interviews', desc: 'Interviews can be successfully facilitated via VR and metaverse-based office spaces, where candidates can visit the office and conduct interviews with recruiters virtually.' },
];

const MetaversePage: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    window.scrollTo(0, 0);
    if (!containerRef.current) return;

    // Hero animation
    gsap.fromTo('.mv-hero-title',  { opacity: 0, y: 80 }, { opacity: 1, y: 0, duration: 1.3, ease: 'power3.out', delay: 0.1 });
    gsap.fromTo('.mv-hero-sub',    { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 1,   ease: 'power3.out', delay: 0.4 });
    gsap.fromTo('.mv-hero-cta',    { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out', delay: 0.7 });

    // Scroll reveals
    containerRef.current.querySelectorAll('.reveal').forEach(el => {
      gsap.fromTo(el, { opacity: 0, y: 50 }, {
        opacity: 1, y: 0, duration: 1, ease: 'power3.out',
        scrollTrigger: { trigger: el, start: 'top 85%' }
      });
    });

    // Counter animation
    containerRef.current.querySelectorAll('.mv-stat-num').forEach(el => {
      const target = parseFloat(el.getAttribute('data-val') || '0');
      gsap.fromTo({ val: 0 }, { val: target }, {
        duration: 2, ease: 'power2.out',
        onUpdate: function() { (el as HTMLElement).textContent = Math.round(this.targets()[0].val) + (el.getAttribute('data-suffix') || ''); },
        scrollTrigger: { trigger: el, start: 'top 85%' }
      });
    });
  }, []);

  return (
    <div className="metaverse-page-wrap" ref={containerRef}>

      {/* ── Hero ── */}
      <section className="mv-hero">
        <div className="mv-hero-bg">
          <div className="mv-grid-plane" />
          <div className="mv-orb mv-orb-1" />
          <div className="mv-orb mv-orb-2" />
          {[...Array(12)].map((_, i) => (
            <div key={i} className="mv-particle" style={{ left: `${8 + i * 8}%`, animationDelay: `${i * 0.4}s`, animationDuration: `${5 + (i % 4)}s` }} />
          ))}
        </div>
        <div className="mv-hero-content">
          <span className="mv-eyebrow text-mono reveal">MARC ELLIS — INNOVATION</span>
          <h1 className="mv-hero-title">METAVERSE.</h1>
          <p className="mv-hero-sub">
            The UAE's first recruitment & training company to enter the metaverse —<br />
            pioneering the future of talent acquisition.
          </p>
          <div className="mv-hero-actions">
            <a href="https://spatial.io/s/Marc-Ellis-UAE-Office-62e286504a19a00001d63cc6?share=7355064781818758431"
               target="_blank" rel="noopener noreferrer" className="mv-cta-primary mv-hero-cta">
              Visit Us in the Metaverse ↗
            </a>
          </div>
        </div>
        <div className="mv-hero-orb-display">
          <div className="mv-display-ring ring-1" />
          <div className="mv-display-ring ring-2" />
          <div className="mv-display-ring ring-3" />
          <div className="mv-display-core" />
          <span className="mv-display-label text-mono">SPATIAL.IO</span>
        </div>
      </section>

      {/* ── Stats ── */}
      <section className="mv-stats-section">
        <div className="mv-stats-grid reveal">
          <div className="mv-stat-card">
            <span className="mv-stat-num" data-val="400" data-suffix="M+">0</span>
            <span className="mv-stat-label text-mono">Active Metaverse Users</span>
          </div>
          <div className="mv-stat-card">
            <span className="mv-stat-num" data-val="40000" data-suffix="">0</span>
            <span className="mv-stat-label text-mono">Jobs — HH Sheikh Hamdan's Strategy</span>
          </div>
          <div className="mv-stat-card">
            <span className="mv-stat-num" data-val="1" data-suffix="st">#1</span>
            <span className="mv-stat-label text-mono">UAE Recruitment Firm in Metaverse</span>
          </div>
        </div>
      </section>

      {/* ── Pioneer Statement ── */}
      <section className="mv-section mv-pioneer">
        <div className="mv-container">
          <div className="mv-pioneer-grid">
            <div className="reveal">
              <span className="text-mono marigold-text">PIONEER</span>
              <h2 className="mv-section-title">Marc Ellis Will Act<br />as a Pioneer</h2>
              <p className="mv-section-body">
                In line with HH Sheikh Hamdan Bin Mohammed's Metaverse strategy — which aims to create 40,000 jobs —
                Marc Ellis Recruitment & Training enters the Metaverse as the region's first recruitment company to do so.
              </p>
              <p className="mv-section-body">
                Marc Ellis will act as a pioneer in the recruitment industry in generating & assisting with finding the
                best talent in the Metaverse using the platform's resources. Moreover, Marc Ellis will also be introducing
                the first-of-its-kind Metaverse Training Academy — where users can join training sessions conducted within
                the Metaverse from anywhere in the world.
              </p>
            </div>
            <div className="mv-pioneer-visual reveal">
              <div className="mv-hologram-box">
                <div className="mv-holo-ring" />
                <div className="mv-holo-ring holo-ring-2" />
                <div className="mv-holo-core" />
                <div className="mv-holo-beam" />
                <span className="mv-holo-label text-mono">METAVERSE OFFICE<br />MARC ELLIS — UAE</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Features Grid ── */}
      <section className="mv-section">
        <div className="mv-container">
          <span className="text-mono marigold-text reveal">BUSINESS BENEFITS</span>
          <h2 className="mv-section-title reveal">The Metaverse Advantage</h2>
          <div className="mv-features-grid">
            {features.map((f, i) => (
              <div className="mv-feature-card reveal" key={i} style={{ animationDelay: `${i * 0.1}s` }}>
                <span className="text-mono marigold-text mv-feature-tag">{f.tag}</span>
                <h3 className="mv-feature-title">{f.title}</h3>
                <p className="mv-feature-desc">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Revolutionizing Section ── */}
      <section className="mv-section mv-revolution">
        <div className="mv-container">
          <div className="mv-revolution-inner reveal">
            <span className="text-mono marigold-text">FUTURE OF RECRUITMENT</span>
            <h2 className="mv-section-title">Revolutionizing<br />Recruitment's Future</h2>
            <p className="mv-section-body" style={{ maxWidth: '700px' }}>
              Marc Ellis has already developed a complete office space with the latest Metaverse technologies.
              Marc Ellis is currently at the research and development phase, ready to implement the best approaches
              and procedures in the recruitment space.
            </p>
            <a href="https://spatial.io/s/Marc-Ellis-UAE-Office-62e286504a19a00001d63cc6?share=7355064781818758431"
               target="_blank" rel="noopener noreferrer" className="mv-cta-primary" style={{ marginTop: '2rem', display: 'inline-block' }}>
              Explore the Office ↗
            </a>
          </div>
        </div>
      </section>

    </div>
  );
};

export default MetaversePage;
