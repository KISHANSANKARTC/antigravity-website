import React from 'react';
import SubPageTemplate from '../components/SubPageTemplate';
import { Link } from 'react-router-dom';

const RPOPage: React.FC = () => {
  return (
    <SubPageTemplate
      title="HR AS A<br/>SERVICE · RPO."
      subtitle="Marc Ellis acts as an extension of your recruitment team."
      seoTitle="Recruitment Process Outsourcing (RPO) in the UAE, KSA & Qatar | Marc Ellis"
      seoDesc="Marc Ellis acts as an extension of your recruitment team. RPO with a 55% average reduction in time-to-hire — on-demand and project-base engagement models with clear SLAs."
      canonical="/services/rpo"
      content={
        <div className="rpo-page-content">
          {/* H1 for SEO (Hidden visually as per clean hero requirement) */}
          <h1 className="sr-only">Recruitment Process Outsourcing in the UAE, Saudi Arabia and Qatar.</h1>

          {/* Intro Section */}
          <section className="sub-section">
            <span className="text-mono marigold-text reveal-text">SERVICE · 02</span>
            <h2 className="reveal-text">HR as a Service · RPO.</h2>
            <p className="reveal-text lede">
              Marc Ellis acts as an extension of your recruitment team, with our dedicated recruiters 
              working as part of your organisation to meet your hiring needs. Our RPO team has 
              reduced time-to-hire by an average of 55% for our clients, saving hundreds of 
              manpower hours and ultimately generating millions in revenue.
            </p>
          </section>

          {/* Engagement Breakdown */}
          <section className="sub-section bg-darker">
            <div className="engagement-grid">
              <div className="engagement-item reveal-text">
                <h3 className="marigold-text">01 — On-demand RPO</h3>
                <p>
                  Suitable for unexpected high volumes of hires that your internal team is unable 
                  to fulfil within the time allocated. We plug in our RPO team to support and fill 
                  the gap in the talent acquisition process.
                </p>
              </div>
              <div className="engagement-item reveal-text">
                <h3 className="marigold-text">02 — Project-base RPO</h3>
                <p>
                  Suitable for large-volume and long-term hiring projects. We strategically work 
                  with you to identify the roles, allowing us to select our best subject-matter 
                  expert recruiters to support you in finding the talent needed.
                </p>
              </div>
            </div>
          </section>

          {/* SLA Panel */}
          <section className="sub-section light-section" style={{ color: '#000' }}>
            <h2 className="reveal-text">Standard SLAs and KPIs — adaptable as required.</h2>
            <p className="reveal-text" style={{ marginBottom: '3rem', opacity: 0.8 }}>
              Our client-first approach prioritises speed and quality in the recruitment process. 
              Each client benefits from customised SLAs and KPIs, ensuring tailored solutions that 
              meet their specific needs.
            </p>
            <ul className="sla-list reveal-text">
              <li>Long list of 10 candidates within 24 hours</li>
              <li>Shortlist of 6 qualified profiles submitted within 48 / 72 hours, depending on requirement</li>
              <li>4 profiles shortlisted for first-round interview</li>
              <li>Minimum of 6 demands per month per assigned recruiter</li>
              <li>Target of 4 hires per month per assigned recruiter</li>
              <li>1 resource selected per requisition</li>
            </ul>
          </section>

          {/* Closing CTA */}
          <section className="sub-section cta-centered">
            <h2 className="reveal-text">Looking to scale your hiring function?</h2>
            <p className="reveal-text" style={{ marginBottom: '3rem' }}>
              Tell us about the volume, the timeline and the role profiles. We will come back with a 
              recommended RPO model and a draft SLA.
            </p>
            <Link to="/contact" className="cta-button reveal-text">CONTACT US →</Link>
          </section>
        </div>
      }
    />
  );
};

export default RPOPage;
