import React from 'react';
import SubPageTemplate from '../components/SubPageTemplate';

const AISolutionsPage: React.FC = () => {
  return (
    <SubPageTemplate
      title="AI AGENT<br/>SOLUTIONS."
      subtitle="Leveraging artificial intelligence to transform your recruitment and HR operations."
      seoTitle="AI Agent Solutions | Recruitment Automation | Marc Ellis"
      seoDesc="Transform your hiring process with Marc Ellis AI solutions. Our custom AI agents streamline candidate screening, engagement, and HR workflows."
      canonical="/services/ai-solutions"
      content={
        <section className="sub-section">
          <div className="text-block reveal-text">
            <h2>The Future of Talent Acquisition</h2>
            <p>
              In a rapidly evolving digital landscape, Marc Ellis is at the forefront of integrating AI into the recruitment lifecycle. 
              Our AI Agent Solutions are designed to reduce time-to-hire, eliminate bias, and provide a seamless experience for both 
              employers and candidates.
            </p>
          </div>
          <div className="grid-3" style={{ marginTop: '4rem' }}>
            <div className="grid-item reveal-text">
              <span className="text-mono marigold-text">AUTOMATION</span>
              <h3>Intelligent Screening</h3>
              <p>AI agents that analyze skills, experience, and cultural fit with precision, ensuring only the top 1% reach your desk.</p>
            </div>
            <div className="grid-item reveal-text">
              <span className="text-mono marigold-text">ENGAGEMENT</span>
              <h3>24/7 Candidate Bot</h3>
              <p>Instant engagement and scheduling with candidates across time zones, maintaining interest and brand presence.</p>
            </div>
            <div className="grid-item reveal-text">
              <span className="text-mono marigold-text">INSIGHTS</span>
              <h3>Predictive Analytics</h3>
              <p>Data-driven insights that predict hiring success and employee longevity using historical and market data.</p>
            </div>
          </div>
        </section>
      }
    />
  );
};

export default AISolutionsPage;
