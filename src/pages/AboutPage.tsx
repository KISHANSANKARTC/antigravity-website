import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Link } from 'react-router-dom';
import SectionEyebrow from '../components/SectionEyebrow';
import SectionWatermark from '../components/SectionWatermark';
import AboutNav from '../components/AboutNav';
import './AboutPage.css';
import SEO from '../components/SEO';

const AboutPage: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    window.scrollTo(0, 0);
    if (!containerRef.current) return;

    // Reveal animations for all sections
    const reveals = containerRef.current.querySelectorAll('.about-reveal');
    reveals.forEach((el) => {
      gsap.fromTo(el,
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 1.2,
          ease: "power3.out",
          scrollTrigger: {
            trigger: el,
            start: "top 85%",
          }
        }
      );
    });

    // Special staggered reveal for list items
    const staggerLists = containerRef.current.querySelectorAll('.about-stagger-list');
    staggerLists.forEach((list) => {
      gsap.fromTo(list.children,
        { opacity: 0, x: -20 },
        {
          opacity: 1,
          x: 0,
          stagger: 0.15,
          duration: 1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: list,
            start: "top 80%",
          }
        }
      );
    });

    return () => {
      ScrollTrigger.getAll().forEach(t => t.kill());
    };
  }, []);

  const aboutSchema = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    "mainEntity": {
      "@type": "Organization",
      "name": "Marc Ellis",
      "description": "A people-centric organisation, focused within the technology ecosystem."
    }
  };

  return (
    <div className="about-page-wrapper" ref={containerRef}>
      <SEO 
        title="About Marc Ellis | Strategic Talent Partner in the GCC"
        description="Marc Ellis is a people-centric, award-winning strategic talent partner serving the UAE, Saudi Arabia and Qatar. Learn about our story, our people and our recognition."
        canonical="/about"
        schema={aboutSchema}
      />
      <AboutNav />
      
      <section className="about-intro-section">

        <div className="about-container">
          <div className="about-reveal">
            <SectionEyebrow text="About Marc Ellis" large={true} />
          </div>
          <h2 className="about-headline about-reveal">
            A people-centric organisation, focused within the technology ecosystem.
          </h2>
          <p className="about-lede about-reveal">
            Marc Ellis is a strategic talent partner serving clients across the United Arab Emirates, 
            the Kingdom of Saudi Arabia and Qatar. We attract, retain and train talent, and we execute 
            projects in the technology, digital and cybersecurity fields across diverse industries.
          </p>
        </div>
      </section>

      {/* ─── WHO WE ARE ─── */}
      <section className="about-section who-we-are">
        <div className="about-container">
          <div className="about-grid">
            <div className="about-col-left">
              <h2 className="about-section-heading about-reveal">Who we are.</h2>
            </div>
            <div className="about-col-right">
              <div className="about-text-block about-reveal">
                <p>
                  We are an award-winning organisation focused within the technology ecosystem. 
                  Our work spans the full talent lifecycle — from a single senior hire to a fully 
                  outsourced delivery team, from executive search to corporate training, and 
                  from process automation to AI-led recruitment.
                </p>
                <p>
                  Our clients rely on Marc Ellis to support their organisational growth strategies. 
                  The trust we have built shows in the numbers: more than 110 clients have engaged us, 
                  more than 2,600 resources have been successfully onboarded, and our teams hold 
                  over 100 years of combined expertise across our service areas.
                </p>
              </div>
              <div className="about-stats-grid about-reveal">
                <div className="about-stat-item">
                  <span className="stat-num">110+</span>
                  <span className="stat-lab text-mono">CLIENTS</span>
                </div>
                <div className="about-stat-item">
                  <span className="stat-num">2.6k+</span>
                  <span className="stat-lab text-mono">ONBOARDED</span>
                </div>
                <div className="about-stat-item">
                  <span className="stat-num">100+</span>
                  <span className="stat-lab text-mono">YEARS EXP</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── WHAT WE BELIEVE ─── */}
      <section className="about-section what-we-believe bg-darker">
        <div className="about-container">
          <div className="about-grid">
            <div className="about-col-left">
              <h2 className="about-section-heading about-reveal">What we believe.</h2>
            </div>
            <div className="about-col-right">
              <div className="about-text-block about-reveal">
                <p className="high-impact-text">
                  Talent is not a commodity, and recruitment is not a transaction.
                </p>
                <p>
                  The technology programmes shaping the GCC — banking modernisation, ERP rollouts, 
                  cloud migrations, cybersecurity, AI adoption — depend on getting the right people 
                  in the right seats, on time, with the right context.
                </p>
                <p>
                  That belief shapes how we work. Our recruiters specialise by domain rather than by desk. 
                  Our outsourcing model is built around regional compliance from day one. Our training 
                  academy is designed around the roles people are stepping into, not certificates for 
                  their own sake. And our AI tools exist to make the human judgement at the centre of 
                  recruitment sharper, not to replace it.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── RECOGNITION ─── */}
      <section className="about-section recognition">
        <div className="about-container">
          <h2 className="about-section-heading about-reveal">Recognition.</h2>
          <p className="about-reveal" style={{ marginBottom: '4rem', opacity: 0.6 }}>
            Marc Ellis has been recognised across the regional industry’s most established awards.
          </p>
          <div className="recognition-list about-stagger-list">
            <div className="recognition-item">
              <span className="rec-year text-mono">WINNER</span>
              <span className="rec-name">TIARA Recruitment Awards UAE</span>
            </div>
            <div className="recognition-item">
              <span className="rec-year text-mono">WINNER</span>
              <span className="rec-name">TIARA Recruitment Awards MENA</span>
            </div>
            <div className="recognition-item">
              <span className="rec-year text-mono">CERTIFIED</span>
              <span className="rec-name">Best Workplaces UAE</span>
            </div>
            <div className="recognition-item">
              <span className="rec-year text-mono">CERTIFIED</span>
              <span className="rec-name">Best Workplaces Middle East</span>
            </div>
            <div className="recognition-item">
              <span className="rec-year text-mono">CERTIFIED</span>
              <span className="rec-name">Best Workplaces for Women</span>
            </div>
          </div>
        </div>
      </section>

      {/* ─── WHERE WE OPERATE ─── */}
      <section className="about-section where-we-operate bg-darker">
        <div className="about-container">
          <h2 className="about-section-heading about-reveal">Where we operate.</h2>
          <div className="operations-grid about-stagger-list">
            <div className="op-card">
              <h3 className="marigold-text">United Arab Emirates</h3>
              <span className="op-tag text-mono">HEADQUARTERS</span>
              <p>Our largest market, with active engagements across banking, government, technology and aviation.</p>
            </div>
            <div className="op-card">
              <h3 className="marigold-text">Kingdom of Saudi Arabia</h3>
              <span className="op-tag text-mono">CORE MARKET</span>
              <p>A core delivery market across banking, aviation, government and tourism sectors.</p>
            </div>
            <div className="op-card">
              <h3 className="marigold-text">Qatar</h3>
              <span className="op-tag text-mono">REGIONAL HUB</span>
              <p>Active recruitment, outsourcing and managed services delivery across technology and banking.</p>
            </div>
            <div className="op-card">
              <h3 className="marigold-text">United Kingdom</h3>
              <span className="op-tag text-mono">TRAINING REACH</span>
              <p>Training Academy delivery reach for professionals across the GCC and the UK.</p>
            </div>
          </div>
        </div>
      </section>

      {/* ─── CLOSING CTA ─── */}
      <section className="about-closing-cta">
        <div className="cta-content about-reveal">
          <h2 className="cta-headline">Work with us.</h2>
          <p className="cta-body">
            Whether you are looking for a single senior hire, a managed delivery team or a 
            partner for a long-term hiring programme, the conversation starts here.
          </p>
          <Link to="/#contact" className="cta-large-btn hoverable">
            CONTACT US ↗
          </Link>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;
