import React from 'react';
import SubPageTemplate from '../components/SubPageTemplate';
import FivePillars from '../components/FivePillars';

const AcademyPage: React.FC = () => {
  return (
    <SubPageTemplate
      title="TRAINING<br/>ACADEMY."
      subtitle="A hands-on academy with world-class trainers and certification bodies."
      seoTitle="Training Academy | Corporate Training in the GCC & UK | Marc Ellis"
      seoDesc="A hands-on training academy with world-class trainers and certification bodies. Five pillars: Leadership, Emotional Intelligence, Digital Literacy, Professional Development and Business Skills. Customised corporate training available."
      canonical="/services/training"
      content={
        <div className="academy-page-content">
          <h1 className="sr-only">Training Academy.</h1>

          {/* Intro Section */}
          <section className="sub-section">
            <span className="text-mono marigold-text reveal-text">SERVICE · 06</span>
            <h2 className="reveal-text">Training Academy.</h2>
            <p className="reveal-text lede">
              Our goal is to empower professionals with the knowledge and skills needed to thrive in 
              today’s competitive market. Through essential training, we have helped many individuals 
              regain their footing and re-enter the workforce. The vision has evolved into a strong 
              academy, drawing world-class trainers and certification bodies to support professionals 
              across the GCC and the UK.
            </p>
            <p className="reveal-text" style={{ marginTop: '2rem', opacity: 0.8 }}>
              We also deliver Corporate Training, collaborating with our clients to develop 
              customised training programmes aimed at improving team performance.
            </p>
          </section>

          {/* Five Pillars */}
          <section className="sub-section bg-darker">
            <h2 className="reveal-text">Five Pillars of Excellence</h2>
            <FivePillars />
          </section>

          {/* Closing CTA */}
          <section className="sub-section cta-centered">
            <h2 className="reveal-text">Looking to upskill a team — or yourself?</h2>
            <p className="reveal-text" style={{ marginBottom: '3rem' }}>
              The Academy team will recommend the right pillar, the right format (in-person or online) 
              and the right duration based on your goals.
            </p>
            <a href="mailto:academy@marc-ellis.com" className="cta-button reveal-text">EMAIL ACADEMY →</a>
          </section>
        </div>
      }
    />
  );
};

export default AcademyPage;
