import React from 'react';
import SubPageTemplate from '../components/SubPageTemplate';

const RecruitmentPage: React.FC = () => {
  return (
    <SubPageTemplate
      title="RECRUITMENT<br/>SOLUTIONS."
      subtitle="Permanent and contract hiring through domain specialism."
      seoTitle="Recruitment & Outsourcing Solutions | Marc Ellis"
      seoDesc="Find top talent with Marc Ellis, the leading recruitment and outsourcing agency in the UAE, KSA, and Qatar. Permanent and contract staffing experts."
      canonical="/services/recruitment"
      content={
        <div className="recruitment-page-content">
          <section className="sub-section">
            <span className="text-mono marigold-text reveal-text">SERVICE · 01</span>
            <h2 className="reveal-text">At Marc Ellis, we understand the importance of building a highly skilled workforce.</h2>
            <p className="reveal-text lede">
              Our team of experienced recruiters specializes in identifying and attracting top talent 
              across various industries and sectors, specializing by domain rather than by desk.
            </p>
          </section>

          <section className="sub-section bg-darker">
            <div className="engagement-grid">
              <div className="engagement-item reveal-text">
                <h3 className="marigold-text">Permanent Recruitment</h3>
                <p>Tailored solutions to find the perfect long-term fit for your organization’s culture and technical needs.</p>
              </div>
              <div className="engagement-item reveal-text">
                <h3 className="marigold-text">Contract Recruitment</h3>
                <p>Highly skilled professionals ready to hit the ground running for specific projects or temporary positions.</p>
              </div>
            </div>
          </section>

          <section className="sub-section">
            <h2 className="reveal-text">Why Marc Ellis?</h2>
            <div className="engagement-grid" style={{ gridTemplateColumns: 'repeat(4, 1fr)', gap: '2rem' }}>
              <div className="engagement-item reveal-text">
                <h4 className="marigold-text text-mono">AWARD WINNING</h4>
                <p style={{ fontSize: '0.9rem' }}>Recognized agency for exceptional service delivery.</p>
              </div>
              <div className="engagement-item reveal-text">
                <h4 className="marigold-text text-mono">ISO CERTIFIED</h4>
                <p style={{ fontSize: '0.9rem' }}>ISO 9001 and 27001 Certified standards.</p>
              </div>
              <div className="engagement-item reveal-text">
                <h4 className="marigold-text text-mono">GCC EXPERTISE</h4>
                <p style={{ fontSize: '0.9rem' }}>15+ years navigating the regional business environment.</p>
              </div>
              <div className="engagement-item reveal-text">
                <h4 className="marigold-text text-mono">NO HIRE, NO FEE</h4>
                <p style={{ fontSize: '0.9rem' }}>You only pay when you successfully onboard your hire.</p>
              </div>
            </div>
          </section>

          <section className="sub-section light-section" style={{ color: '#000' }}>
            <h2 className="reveal-text">Our Outsourcing Capabilities</h2>
            <div className="sla-list">
              <div className="reveal-text">Staff Augmentation</div>
              <div className="reveal-text">IT Outsourcing</div>
              <div className="reveal-text">Recruitment Process Outsourcing (RPO)</div>
              <div className="reveal-text">Managed Service Provider (MSP)</div>
            </div>
          </section>

          <section className="sub-section cta-centered">
            <h2 className="reveal-text">Ready to transform your workforce?</h2>
            <a href="/contact" className="cta-button reveal-text">GET IN TOUCH →</a>
          </section>
        </div>
      }
    />
  );
};

export default RecruitmentPage;
