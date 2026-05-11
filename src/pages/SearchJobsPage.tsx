import React, { useState } from 'react';
import SubPageTemplate from '../components/SubPageTemplate';
import { Link } from 'react-router-dom';
import { seedJobs } from '../data/jobs';
import './SearchJobsPage.css';

const SearchJobsPage: React.FC = () => {
  const [filters, setFilters] = useState({
    country: 'All countries',
    serviceLine: 'All service lines',
    seniority: 'All seniority levels',
    employmentType: 'All',
    search: ''
  });

  const filteredJobs = seedJobs.filter(job => {
    const matchesCountry = filters.country === 'All countries' || job.location.includes(filters.country);
    const matchesService = filters.serviceLine === 'All service lines' || job.serviceLine.includes(filters.serviceLine);
    const matchesSeniority = filters.seniority === 'All seniority levels' || job.seniority === filters.seniority;
    const matchesType = filters.employmentType === 'All' || job.type === filters.employmentType;
    const matchesSearch = job.title.toLowerCase().includes(filters.search.toLowerCase()) || 
                          job.summary.toLowerCase().includes(filters.search.toLowerCase());
    
    return matchesCountry && matchesService && matchesSeniority && matchesType && matchesSearch;
  });

  return (
    <SubPageTemplate
      title="OPEN<br/>ROLES."
      subtitle="Live opportunities across technology, banking and digital."
      seoTitle="Open Roles in Technology, Banking & Digital — UAE, KSA, Qatar | Marc Ellis"
      seoDesc="Browse current open roles across the GCC in technology, banking, digital and cybersecurity. Filter by country, service line, seniority and employment type."
      canonical="/jobs"
      content={
        <div className="jobs-board-content">
          <h1 className="sr-only">Open roles.</h1>

          {/* Intro */}
          <section className="sub-section">
            <span className="text-mono marigold-text reveal-text">JOBS</span>
            <h2 className="reveal-text">Open roles.</h2>
            <p className="reveal-text lede">
              Live opportunities across the United Arab Emirates, Saudi Arabia and Qatar. Filter by 
              country, seniority or employment type. New roles are added every week.
            </p>
          </section>

          {/* Filters UI */}
          <section className="jobs-filters-section reveal-text">
            <div className="filters-grid">
              <div className="filter-group">
                <label>Country</label>
                <select value={filters.country} onChange={e => setFilters({...filters, country: e.target.value})}>
                  <option>All countries</option>
                  <option>UAE</option>
                  <option>Saudi Arabia</option>
                  <option>Qatar</option>
                  <option>Remote</option>
                </select>
              </div>
              <div className="filter-group">
                <label>Service Line</label>
                <select value={filters.serviceLine} onChange={e => setFilters({...filters, serviceLine: e.target.value})}>
                  <option>All service lines</option>
                  <option>Recruitment</option>
                  <option>RPO</option>
                  <option>Outsourcing</option>
                  <option>Managed Services</option>
                </select>
              </div>
              <div className="filter-group">
                <label>Seniority</label>
                <select value={filters.seniority} onChange={e => setFilters({...filters, seniority: e.target.value})}>
                  <option>All seniority levels</option>
                  <option>Junior</option>
                  <option>Mid</option>
                  <option>Senior</option>
                  <option>Executive</option>
                </select>
              </div>
              <div className="filter-group">
                <label>Employment Type</label>
                <select value={filters.employmentType} onChange={e => setFilters({...filters, employmentType: e.target.value})}>
                  <option>All</option>
                  <option>Permanent</option>
                  <option>Contract</option>
                </select>
              </div>
              <div className="filter-group search-group">
                <label>Search</label>
                <input 
                  type="text" 
                  placeholder="Search roles..." 
                  value={filters.search}
                  onChange={e => setFilters({...filters, search: e.target.value})}
                />
              </div>
            </div>

            <div className="job-count-row text-mono marigold-text">
              {filteredJobs.length} open roles
            </div>
          </section>

          {/* Jobs Listing */}
          <section className="sub-section">
            <div className="jobs-listing">
              {filteredJobs.length > 0 ? (
                filteredJobs.map(job => (
                  <Link to={`/jobs/${job.id}`} className="job-card reveal-text" key={job.id}>
                    <div className="job-card-meta text-mono">
                      <span>{job.location}</span>
                      <span>{job.type}</span>
                      <span>{job.seniority}</span>
                    </div>
                    <h3 className="job-card-title">{job.title}</h3>
                    <p className="job-card-summary">{job.summary}</p>
                    <div className="job-card-footer">
                      <span className="posted-date text-mono">{job.postedDate}</span>
                      <span className="salary-tag marigold-text text-mono">{job.salary}</span>
                    </div>
                  </Link>
                ))
              ) : (
                <div className="empty-state reveal-text">
                  <h3>No roles match these filters.</h3>
                  <p>Try widening the search or checking back next week.</p>
                </div>
              )}
            </div>
          </section>

          {/* Closing CTA Block */}
          <section className="sub-section cta-centered bg-darker">
            <h2 className="reveal-text">Cannot see the right role?</h2>
            <p className="reveal-text" style={{ marginBottom: '3rem' }}>
              Send us your CV. Our recruiters work across more than the roles publicly listed, 
              and we keep candidate profiles on file for the right opening.
            </p>
            <a href="mailto:enquiry@marc-ellis.com" className="cta-button reveal-text">REGISTER CV →</a>
          </section>
        </div>
      }
    />
  );
};

export default SearchJobsPage;
