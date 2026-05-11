import React from 'react';
import SubPageTemplate from '../components/SubPageTemplate';
import { Link } from 'react-router-dom';

const OutsourcingPage: React.FC = () => {
  return (
    <SubPageTemplate
      title="OUTSOURCING<br/>SOLUTIONS."
      subtitle="Agile, compliant and scalable workforce solutions across the GCC."
      seoTitle="Outsourcing Solutions in the UAE, KSA & Qatar | Marc Ellis"
      seoDesc="Agile, compliant and scalable workforce solutions across the GCC. Time & material, visa sponsorship, and WPS-compliant payroll — with full Emiratisation, Saudisation and Qatarisation compliance."
      canonical="/services/outsourcing"
      content={
        <div className="outsourcing-page-content">
          <h1 className="sr-only">Workforce Outsourcing Solutions across the GCC.</h1>

          {/* Intro Section */}
          <section className="sub-section">
            <span className="text-mono marigold-text reveal-text">SERVICE · 03</span>
            <h2 className="reveal-text">Outsourcing Solutions.</h2>
            <p className="reveal-text lede">
              We provide agile, compliant and scalable workforce solutions across the United Arab Emirates, 
              Saudi Arabia and Qatar. Marc Ellis is a vital partner to our clients to drive efficiency, 
              meet compliance, and access specialised talent.
            </p>
          </section>

          {/* Three Pillar Breakdown */}
          <section className="sub-section bg-darker">
            <div className="engagement-grid" style={{ gridTemplateColumns: 'repeat(3, 1fr)' }}>
              <div className="engagement-item reveal-text">
                <h3 className="marigold-text">01 — Time & Material</h3>
                <ul className="simple-list">
                  <li>Flexible workforce model billed on actual time spent or deliverables achieved</li>
                  <li>Ideal for project-based engagements, short-term demands, or variable workloads</li>
                  <li>Enables rapid scalability and high resource utilisation without long-term commitments</li>
                </ul>
              </div>
              <div className="engagement-item reveal-text">
                <h3 className="marigold-text">02 — Visa Sponsorship</h3>
                <p>Full sponsorship and onboarding of outsourced staff under Marc Ellis or partner entities.</p>
                <ul className="simple-list" style={{ marginTop: '1rem' }}>
                  <li>Employment visas and residency permits, aligned with local labour laws</li>
                  <li>PRO services, medical testing, and onboarding support</li>
                  <li>Guaranteed compliance with Emiratisation, Saudisation and Qatarisation regulations</li>
                </ul>
              </div>
              <div className="engagement-item reveal-text">
                <h3 className="marigold-text">03 — Payroll Outsourcing</h3>
                <p>Seamless payroll processing for outsourced and internal staff:</p>
                <ul className="simple-list" style={{ marginTop: '1rem' }}>
                  <li>WPS-compliant salary disbursement (UAE / KSA)</li>
                  <li>Statutory deductions, end-of-service benefits, and payslip generation</li>
                  <li>Taxation and benefit management tailored to each jurisdiction</li>
                </ul>
              </div>
            </div>
          </section>

          {/* Closing CTA */}
          <section className="sub-section cta-centered">
            <h2 className="reveal-text">Need a workforce on the ground?</h2>
            <p className="reveal-text" style={{ marginBottom: '3rem' }}>
              From a single contractor to a fully sponsored team of one hundred, we will scope the 
              model, the timelines and the compliance from the first call.
            </p>
            <Link to="/contact" className="cta-button reveal-text">CONTACT US →</Link>
          </section>
        </div>
      }
    />
  );
};

export default OutsourcingPage;
