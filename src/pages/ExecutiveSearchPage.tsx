import React from 'react';
import SubPageTemplate from '../components/SubPageTemplate';
import { Link } from 'react-router-dom';

const ExecutiveSearchPage: React.FC = () => {
  return (
    <SubPageTemplate
      title="EXECUTIVE<br/>SEARCH."
      subtitle="Retained executive search for senior leadership and board appointments."
      seoTitle="Executive Search in the UAE, KSA & Qatar | Marc Ellis"
      seoDesc="Retained executive search for senior leadership and board appointments. A 12-step process across briefing, shortlist and onboarding, with follow-ups at 1, 3 and 6 months after joining."
      canonical="/services/executive-search"
      content={
        <div className="exec-search-page-content">
          <h1 className="sr-only">Executive Search across the GCC.</h1>

          {/* Intro Section */}
          <section className="sub-section">
            <span className="text-mono marigold-text reveal-text">SERVICE · 04</span>
            <h2 className="reveal-text">Executive Search.</h2>
            <p className="reveal-text lede">
              Executive search is a retained search process, operating on an exclusive basis, 
              for finding high-level senior candidates. The focus is on placing passive 
              candidates in executive and senior-level positions.
            </p>
          </section>

          {/* Strategy Components */}
          <section className="sub-section bg-darker">
            <h3 className="reveal-text marigold-text">Tailored Strategy Components</h3>
            <p className="reveal-text" style={{ marginBottom: '4rem' }}>
              The executive search strategy is tailored to the specific needs of the client and has three major components:
            </p>
            <div className="engagement-grid" style={{ gridTemplateColumns: 'repeat(3, 1fr)' }}>
              <div className="engagement-item reveal-text">
                <div className="text-mono marigold-text" style={{ fontSize: '3rem', fontWeight: 900, marginBottom: '1rem' }}>01</div>
                <h4>Geographical Scope</h4>
                <p>Defining the regional or global reach required for the search.</p>
              </div>
              <div className="engagement-item reveal-text">
                <div className="text-mono marigold-text" style={{ fontSize: '3rem', fontWeight: 900, marginBottom: '1rem' }}>02</div>
                <h4>Industry Criteria</h4>
                <p>Targeting specific sectors and vertical markets for relevant expertise.</p>
              </div>
              <div className="engagement-item reveal-text">
                <div className="text-mono marigold-text" style={{ fontSize: '3rem', fontWeight: 900, marginBottom: '1rem' }}>03</div>
                <h4>Functional Scope</h4>
                <p>Detailed mapping of roles and core competencies needed for the position.</p>
              </div>
            </div>
          </section>

          {/* 12-Step Process */}
          <section className="sub-section">
            <h2 className="reveal-text">The 12-Step Process</h2>
            <div className="process-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '4rem', marginTop: '4rem' }}>
              <div className="process-phase reveal-text">
                <h3 className="marigold-text">Phase 1 — Briefing</h3>
                <ul className="simple-list">
                  <li>Briefing & assignment</li>
                  <li>Mapping the candidates within the target list</li>
                  <li>Screening of relevant candidates</li>
                  <li>Client internal interviews</li>
                </ul>
              </div>
              <div className="process-phase reveal-text">
                <h3 className="marigold-text">Phase 2 — Assess</h3>
                <span className="text-mono" style={{ fontSize: '0.8rem', opacity: 0.6 }}>4–6 WEEKS</span>
                <ul className="simple-list" style={{ marginTop: '1rem' }}>
                  <li>Shortlisting</li>
                  <li>Present shortlisted candidate</li>
                  <li>In-depth interviewing & assessing</li>
                  <li>Final candidate selection & decision</li>
                </ul>
              </div>
              <div className="process-phase reveal-text">
                <h3 className="marigold-text">Phase 3 — Onboarding</h3>
                <span className="text-mono" style={{ fontSize: '0.8rem', opacity: 0.6 }}>8–12 WEEKS</span>
                <ul className="simple-list" style={{ marginTop: '1rem' }}>
                  <li>Reference checks</li>
                  <li>Offer negotiation & signing</li>
                  <li>Candidate onboarding</li>
                  <li>Follow-up at 1, 3 and 6 months</li>
                </ul>
              </div>
            </div>
          </section>

          {/* Closing CTA */}
          <section className="sub-section cta-centered">
            <h2 className="reveal-text">Searching for a senior leader?</h2>
            <p className="reveal-text" style={{ marginBottom: '3rem' }}>
              Confidential briefings welcomed. We will scope the geography, the industry criteria 
              and the functional brief in the first conversation.
            </p>
            <Link to="/contact" className="cta-button reveal-text">CONTACT US →</Link>
          </section>
        </div>
      }
    />
  );
};

export default ExecutiveSearchPage;
