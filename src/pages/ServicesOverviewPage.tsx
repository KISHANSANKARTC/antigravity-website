import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import SEO from '../components/SEO';
import './ServicesOverviewPage.css';

const servicesData = [
  {
    id: "01",
    title: "Recruitment Solutions",
    link: "/services/recruitment",
    desc: "Permanent and contract hiring through two engagement models — contingent and retained. Built around domain specialism, with structured check-ins from Day 1 to Week 4."
  },
  {
    id: "02",
    title: "HR as a Service · RPO",
    link: "/services/rpo",
    desc: "Marc Ellis acts as an extension of your recruitment team. Our RPO model has reduced time-to-hire by an average of 55% for our clients, with on-demand and project-base engagement options."
  },
  {
    id: "03",
    title: "Outsourcing Solutions",
    link: "/services/outsourcing",
    desc: "Agile, compliant, scalable workforce solutions across the UAE, KSA and Qatar — covering Time & Material engagement, full visa sponsorship, and WPS-compliant payroll outsourcing."
  },
  {
    id: "04",
    title: "Executive Search",
    link: "/services/executive-search",
    desc: "A retained, exclusive search process for senior leadership and board appointments. A 12-step methodology across briefing, shortlist and onboarding, with follow-ups at 1, 3 and 6 months."
  },
  {
    id: "05",
    title: "Managed Services",
    link: "/services/managed-services",
    desc: "Adaptable staff augmentation and full-scope IT project delivery. Tool-agnostic expertise across ERP, cloud, cybersecurity, CRM, BI/AI and enterprise architecture."
  },
  {
    id: "06",
    title: "Training Academy",
    link: "/services/training",
    desc: "A hands-on academy with world-class trainers and certification bodies, plus customised corporate training. Five pillars: Leadership, Emotional Intelligence, Digital Literacy, Professional Development, Business Skills."
  },
  {
    id: "07",
    title: "AI Agent Solutions",
    link: "/services/ai-solutions",
    desc: "Pioneers in applying AI to recruitment and operations. Anchored by Onyx, our in-house AI recruitment platform, and extending into broader AI agents for HR, operations and customer-facing workflows."
  }
];

const ServicesOverviewPage: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;
    const elements = containerRef.current.querySelectorAll('.reveal-text');
    elements.forEach((el) => {
      gsap.fromTo(el,
        { opacity: 0, y: 50 },
        { opacity: 1, y: 0, duration: 1, ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 85%' }
        }
      );
    });
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="services-overview-page" ref={containerRef}>
      <SEO 
        title="Services | Marc Ellis — Recruitment, RPO, Outsourcing, AI"
        description="Seven services across the talent lifecycle: Recruitment Solutions, RPO, Outsourcing, Executive Search, Managed Services, Training Academy and AI Agent Solutions."
        canonical="/services"
      />

      <div className="services-container">
        {/* Empty Hero Section for cinematic visual impact */}
        <section className="sub-hero"></section>

        {/* ─── HERO / INTRO (Moved down) ─── */}
        <section className="services-hero-content">
          <span className="services-eyebrow text-mono marigold-text reveal-text">SERVICES</span>
          <h1 className="services-h1 reveal-text">Seven services across the talent lifecycle.</h1>
          <p className="services-lede reveal-text">
            From a single senior hire to a fully outsourced delivery team, our services are organised around 
            how technology programmes actually get built. Each operates with its own structured process 
            and its own specialist teams.
          </p>
        </section>

        {/* ─── SERVICE CARDS GRID ─── */}
        <section className="services-grid-section">
          <div className="services-card-grid">
            {servicesData.map((svc) => (
              <Link to={svc.link} className="service-summary-card reveal-text" key={svc.id}>
                <div className="card-top">
                  <span className="card-id text-mono">{svc.id}</span>
                  <div className="card-arrow">↗</div>
                </div>
                <h3 className="card-title">{svc.title}</h3>
                <p className="card-desc">{svc.desc}</p>
                <div className="card-footer text-mono">EXPLORE SOLUTION</div>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default ServicesOverviewPage;
