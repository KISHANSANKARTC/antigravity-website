import React from 'react';
import SubPageTemplate from '../components/SubPageTemplate';
import { Link } from 'react-router-dom';

const MethodologyPage: React.FC = () => {
  return (
    <SubPageTemplate
      title="TALENT ATTRACTION<br/>METHODOLOGY."
      subtitle="Six channels working in parallel to reach the unreachable."
      seoTitle="Talent Attraction Methodology | Marc Ellis"
      seoDesc="Six channels working in parallel — anchored by a CRM with 500,000+ candidates and a team of recruiters specialising by domain."
      canonical="/methodology"
      content={
        <div className="methodology-page-content">
          <h1 className="sr-only">Our talent attraction methodology.</h1>

          {/* Intro Section */}
          <section className="sub-section">
            <span className="text-mono marigold-text reveal-text">METHODOLOGY</span>
            <h2 className="reveal-text">Six channels. One methodology.</h2>
            <p className="reveal-text lede">
              Our talent attraction is built across six channels working in parallel. None of them 
              works on its own — together, they explain how Marc Ellis consistently sources 
              passive candidates that other agencies cannot reach.
            </p>
          </section>

          {/* Six Channels Grid */}
          <section className="sub-section bg-darker">
            <div className="engagement-grid" style={{ gridTemplateColumns: 'repeat(3, 1fr)' }}>
              <div className="engagement-item reveal-text">
                <span className="text-mono marigold-text">01</span>
                <h3>CRM</h3>
                <p>A live CRM with a CV bank of over 500,000 candidates. Active business intelligence, live job tracking, and resumes received daily form the foundation of every search.</p>
              </div>
              <div className="engagement-item reveal-text">
                <span className="text-mono marigold-text">02</span>
                <h3>Experienced Recruiters</h3>
                <p>Our recruiters specialise by domain and stay long. Most have walked into Marc Ellis with deep regional networks, and have built on them year after year.</p>
              </div>
              <div className="engagement-item reveal-text">
                <span className="text-mono marigold-text">03</span>
                <h3>Social Media</h3>
                <p>A combined audience of 122,000+ followers across our channels, used for targeted role campaigns, talent communities and employer-brand work for our clients.</p>
              </div>
              <div className="engagement-item reveal-text">
                <span className="text-mono marigold-text">04</span>
                <h3>Events</h3>
                <p>In-person hiring events, industry roundtables and client-hosted sessions across the GCC. Where the screen falls short, the room takes over.</p>
              </div>
              <div className="engagement-item reveal-text">
                <span className="text-mono marigold-text">05</span>
                <h3>Diversity</h3>
                <p>A diverse, regionally representative team. We source the way our clients hire — across nationality, gender and background — because the best shortlists come from the broadest nets.</p>
              </div>
              <div className="engagement-item reveal-text">
                <span className="text-mono marigold-text">06</span>
                <h3>Media Coverage</h3>
                <p>Regular features in regional press and broadcast, including industry titles. Visibility creates inbound — both from clients and from candidates.</p>
              </div>
            </div>
          </section>

          {/* Closing CTA */}
          <section className="sub-section cta-centered">
            <h2 className="reveal-text">Want to see the methodology in action?</h2>
            <p className="reveal-text" style={{ marginBottom: '3rem' }}>
              A first conversation is the fastest way. We will walk you through how we would 
              attack a real role you are trying to fill.
            </p>
            <Link to="/contact" className="cta-button reveal-text">CONTACT US →</Link>
          </section>
        </div>
      }
    />
  );
};

export default MethodologyPage;
