import React from 'react';
import SubPageTemplate from '../components/SubPageTemplate';
import { Link } from 'react-router-dom';

const ManagedServicesPage: React.FC = () => {
  return (
    <SubPageTemplate
      title="MANAGED<br/>SERVICES."
      subtitle="Adaptable staff augmentation and IT project solutions."
      seoTitle="IT Managed Services in the UAE, KSA & Qatar | Marc Ellis"
      seoDesc="Adaptable staff augmentation and IT project solutions. Tool-agnostic expertise across ERP, cloud, cybersecurity, CRM, BI/AI and enterprise architecture."
      canonical="/services/managed-services"
      content={
        <div className="managed-services-page-content">
          <h1 className="sr-only">IT Managed Services across the GCC.</h1>

          {/* Intro Section */}
          <section className="sub-section">
            <span className="text-mono marigold-text reveal-text">SERVICE · 05</span>
            <h2 className="reveal-text">Managed Services.</h2>
            <p className="reveal-text lede">
              We empower companies with adaptable staff augmentation and IT project solutions, 
              providing expertise across a range of platforms and tools. Our managed services 
              have supported multinationals, banks and semi-government organisations in achieving 
              their strategic goals.
            </p>
          </section>

          {/* Engagement Models */}
          <section className="sub-section bg-darker">
            <h3 className="reveal-text marigold-text">Two Engagement Models</h3>
            <div className="engagement-grid" style={{ marginTop: '4rem' }}>
              <div className="engagement-item reveal-text">
                <h3>Staff Augmentation — Team Solution</h3>
                <p>
                  Skilled professionals embedded within your existing team to extend capacity, 
                  with management retained on the client side.
                </p>
              </div>
              <div className="engagement-item reveal-text">
                <h3>Fixed Scope — Entire Project</h3>
                <p>
                  End-to-end ownership of a defined project scope, with delivery accountability 
                  sitting with Marc Ellis.
                </p>
              </div>
            </div>
          </section>

          {/* Tool Agnostic Expertise */}
          <section className="sub-section light-section" style={{ color: '#000' }}>
            <h2 className="reveal-text">Tool-agnostic expertise.</h2>
            <p className="reveal-text" style={{ marginBottom: '3rem', opacity: 0.8 }}>
              We provide deep technical expertise across industry-leading platforms:
            </p>
            <div className="sla-list" style={{ gridTemplateColumns: 'repeat(3, 1fr)' }}>
              <div className="reveal-text">ERP — Oracle, SAP, Microsoft, Odoo</div>
              <div className="reveal-text">Cloud Infrastructure Management</div>
              <div className="reveal-text">BI & Analytics (AI / ML)</div>
              <div className="reveal-text">Cybersecurity Applications</div>
              <div className="reveal-text">CRM / Salesforce Applications</div>
              <div className="reveal-text">Enterprise Architecture (Mega HOPEX)</div>
            </div>
          </section>

          {/* Closing CTA */}
          <section className="sub-section cta-centered">
            <h2 className="reveal-text">Have a project that needs a delivery partner?</h2>
            <p className="reveal-text" style={{ marginBottom: '3rem' }}>
              Whether the brief is a team to plug in or a full project scope to own, 
              we will respond with a recommended model, profile mix and indicative timeline.
            </p>
            <Link to="/contact" className="cta-button reveal-text">CONTACT US →</Link>
          </section>
        </div>
      }
    />
  );
};

export default ManagedServicesPage;
