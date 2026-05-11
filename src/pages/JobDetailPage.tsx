import React, { useEffect, useRef, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import SubPageTemplate from '../components/SubPageTemplate';
import { seedJobs } from '../data/jobs';
import SEO from '../components/SEO';
import gsap from 'gsap';
import './JobDetailPage.css';

const JobDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const [submitted, setSubmitted] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const job = seedJobs.find(j => j.id === slug);

  useEffect(() => {
    window.scrollTo(0, 0);
    if (!containerRef.current) return;

    // Premium reveal animations
    const reveals = containerRef.current.querySelectorAll('.job-reveal');
    reveals.forEach((el) => {
      gsap.fromTo(el, 
        { opacity: 0, x: -30 },
        { 
          opacity: 1, 
          x: 0, 
          duration: 1, 
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 90%" }
        }
      );
    });
  }, [slug]);

  if (!job) {
    return (
      <SubPageTemplate
        title="JOB NOT<br/>FOUND."
        subtitle="The role you are looking for may have been filled or moved."
        seoTitle="Job Not Found | Marc Ellis"
        seoDesc="Job opportunity no longer available."
        canonical="/jobs"
        content={<div className="sub-section"><Link to="/jobs" className="cta-button">BACK TO ALL JOBS</Link></div>}
      />
    );
  }

  const jobPostingSchema = {
    "@context": "https://schema.org/",
    "@type": "JobPosting",
    "title": job.title,
    "description": job.summary,
    "datePosted": job.postedDate,
    "validThrough": job.closingDate,
    "employmentType": job.type,
    "hiringOrganization": {
      "@type": "Organization",
      "name": "Marc Ellis",
      "sameAs": "https://www.marcellis.com"
    },
    "jobLocation": {
      "@type": "Place",
      "address": {
        "@type": "PostalAddress",
        "addressLocality": job.location.split(',')[0].trim(),
        "addressRegion": job.location.split(',')[1]?.trim(),
        "addressCountry": job.location.includes("UAE") ? "AE" : job.location.includes("Saudi") ? "SA" : "QA"
      }
    },
    "baseSalary": {
      "@type": "MonetaryAmount",
      "currency": "AED",
      "value": {
        "@type": "QuantitativeValue",
        "value": 0,
        "unitText": "MONTH"
      }
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // STUB: Integration with ATS endpoint goes here
    console.log("Application submitted to ATS endpoint");
    setSubmitted(true);
  };

  return (
    <div className="job-detail-page" ref={containerRef}>
      <SEO 
        title={`${job.title} — ${job.location} | Marc Ellis`}
        description={`${job.title} role in ${job.location}. ${job.type} · ${job.seniority}. View full job description and apply via Marc Ellis.`}
        canonical={`/jobs/${job.id}`}
        schema={jobPostingSchema}
      />

      <div className="job-detail-container">
        {/* Cinematic Hero (Empty fold as requested) */}
        <section className="sub-hero"></section>

        {/* Breadcrumb */}
        <nav className="job-breadcrumb text-mono job-reveal">
          <Link to="/jobs">JOBS</Link> <span>›</span> {job.title}
        </nav>

        {/* Header Block */}
        <header className="job-header job-reveal">
          <h1 className="job-title-h1">{job.title}</h1>
          <div className="job-meta-row text-mono">
            <span>{job.location.toUpperCase()}</span>
            <span>•</span>
            <span>{job.type.toUpperCase()}</span>
            <span>•</span>
            <span>{job.seniority.toUpperCase()}</span>
          </div>
          <div className="job-sub-meta text-mono opacity-60">
            POSTED {job.postedDate} • REF: ME-{job.id.substring(0,4).toUpperCase()}-{Math.floor(Math.random()*1000)}
          </div>
          <button onClick={() => document.getElementById('apply-form')?.scrollIntoView({behavior:'smooth'})} className="cta-button apply-now-btn">APPLY FOR THIS ROLE</button>
        </header>

        <div className="job-main-grid">
          {/* Body Sections */}
          <div className="job-body">
            <section className="job-section job-reveal">
              <h3>About the role</h3>
              <p>{job.summary}</p>
            </section>

            <section className="job-section job-reveal">
              <h3>Responsibilities</h3>
              <ul className="job-detail-list">
                {job.responsibilities.map((r, i) => <li key={i}>{r}</li>)}
              </ul>
            </section>

            <section className="job-section job-reveal">
              <h3>Requirements</h3>
              <ul className="job-detail-list">
                {job.requirements.map((r, i) => <li key={i}>{r}</li>)}
              </ul>
            </section>

            {job.niceToHaves && (
              <section className="job-section job-reveal">
                <h3>Nice to haves</h3>
                <ul className="job-detail-list">
                  {job.niceToHaves.map((r, i) => <li key={i}>{r}</li>)}
                </ul>
              </section>
            )}

            {job.whatWeOffer && (
              <section className="job-section job-reveal">
                <h3>What we offer</h3>
                <ul className="job-detail-list">
                  {job.whatWeOffer.map((r, i) => <li key={i}>{r}</li>)}
                </ul>
              </section>
            )}

            <section className="job-section job-reveal">
              <h3>About the client</h3>
              <p>{job.clientInfo || "Confidential — details on application"}</p>
            </section>

            {/* Apply Form */}
            <section id="apply-form" className="job-apply-section job-reveal">
              {submitted ? (
                <div className="submission-success">
                  <h2 className="marigold-text">Thank you.</h2>
                  <p>Your application has been received. A member of the Marc Ellis team will be in touch within three business days.</p>
                  <Link to="/jobs" className="text-mono marigold-text" style={{marginTop: '2rem', display:'block'}}>← BACK TO ALL JOBS</Link>
                </div>
              ) : (
                <div className="apply-form-wrapper">
                  <h3>Apply for this role</h3>
                  <form className="apply-form" onSubmit={handleSubmit}>
                    <div className="form-grid">
                      <div className="form-group">
                        <label>FULL NAME *</label>
                        <input type="text" required placeholder="Your full name" />
                      </div>
                      <div className="form-group">
                        <label>EMAIL *</label>
                        <input type="email" required placeholder="email@address.com" />
                      </div>
                      <div className="form-group">
                        <label>PHONE</label>
                        <input type="tel" placeholder="+00 000 0000" />
                      </div>
                      <div className="form-group">
                        <label>CURRENT LOCATION</label>
                        <input type="text" placeholder="City, Country" />
                      </div>
                      <div className="form-group">
                        <label>CURRENT NOTICE PERIOD</label>
                        <input type="text" placeholder="e.g. 1 month" />
                      </div>
                      <div className="form-group">
                        <label>UPLOAD CV (PDF/DOC) *</label>
                        <input type="file" required />
                      </div>
                    </div>
                    <div className="form-group full-width">
                      <label>COVER NOTE (OPTIONAL)</label>
                      <textarea rows={4} placeholder="Briefly introduce yourself..."></textarea>
                    </div>
                    <button type="submit" className="cta-button submit-btn">SUBMIT APPLICATION</button>
                  </form>
                </div>
              )}
            </section>
          </div>

          {/* Sidebar */}
          <aside className="job-sidebar">
            <div className="sidebar-panel job-reveal">
              <h4>Quick Facts</h4>
              <div className="fact-item">
                <span className="fact-label">Location</span>
                <span className="fact-value">{job.location}</span>
              </div>
              <div className="fact-item">
                <span className="fact-label">Salary</span>
                <span className="fact-value">{job.salary}</span>
              </div>
              <div className="fact-item">
                <span className="fact-label">Type</span>
                <span className="fact-value">{job.type}</span>
              </div>
              <div className="fact-item">
                <span className="fact-label">Seniority</span>
                <span className="fact-value">{job.seniority}</span>
              </div>
              <div className="fact-item">
                <span className="fact-label">Posted</span>
                <span className="fact-value">{job.postedDate}</span>
              </div>
              {job.closingDate && (
                <div className="fact-item">
                  <span className="fact-label">Closing Date</span>
                  <span className="fact-value">{job.closingDate}</span>
                </div>
              )}
            </div>

            <div className="sidebar-panel job-reveal">
              <h4>Share this role</h4>
              <div className="share-links">
                <a href={`https://www.linkedin.com/sharing/share-offsite/?url=${window.location.href}`} target="_blank" rel="noreferrer">LinkedIn</a>
                <button onClick={() => navigator.clipboard.writeText(window.location.href)}>Copy Link</button>
              </div>
            </div>

            <div className="sidebar-panel job-reveal">
              <h4>Recruiter Contact</h4>
              <a href="mailto:enquiry@marc-ellis.com" className="marigold-text">enquiry@marc-ellis.com</a>
            </div>
          </aside>
        </div>

        {/* Related Roles Block */}
        <section className="related-roles-section job-reveal">
           <h2 className="section-title">Related Roles</h2>
           <div className="related-grid">
              {seedJobs.filter(j => j.id !== job.id).map(rj => (
                <Link to={`/jobs/${rj.id}`} className="related-card" key={rj.id}>
                  <div className="related-meta text-mono marigold-text">{rj.location.split(',')[0]} • {rj.type}</div>
                  <h4>{rj.title}</h4>
                  <div className="related-arrow">→</div>
                </Link>
              ))}
           </div>
        </section>
      </div>
    </div>
  );
};

export default JobDetailPage;
