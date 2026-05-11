import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { blogPosts } from '../data/blogData';
import './SubPage.css';
import './BlogFullPage.css';

const categories = ['All', 'IT Recruitment', 'HR Trends', 'Training', 'Career Tips', 'Laws & Regulations', 'Scrum Master'];

const BlogPage: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeCategory, setActiveCategory] = useState('All');

  const filtered = activeCategory === 'All' ? blogPosts : blogPosts.filter(a => a.cat === activeCategory);

  useEffect(() => {
    window.scrollTo(0, 0);
    if (!containerRef.current) return;

    gsap.fromTo('.bl-hero-title', { opacity: 0, y: 80 }, { opacity: 1, y: 0, duration: 1.3, ease: 'power3.out', delay: 0.1 });
    gsap.fromTo('.bl-hero-sub',   { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 1,   ease: 'power3.out', delay: 0.4 });

    containerRef.current.querySelectorAll('.reveal').forEach(el => {
      gsap.fromTo(el, { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.9, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 88%' } });
    });
  }, []);

  useEffect(() => {
    gsap.fromTo('.bl-article-card', { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.6, stagger: 0.08, ease: 'power3.out', delay: 0.1 });
  }, [activeCategory]);

  return (
    <div className="blog-full-wrap" ref={containerRef}>

      {/* Hero */}
      <section className="bl-hero">
        <div className="bl-hero-bg">
          <div className="bl-orb bl-orb-1" />
          <div className="bl-orb bl-orb-2" />
          {[...Array(6)].map((_,i)=>(
            <div key={i} className="bl-line" style={{ left:`${15+i*14}%`, animationDelay:`${i*0.5}s` }} />
          ))}
        </div>
        <div className="bl-hero-content">
          <span className="text-mono bl-eyebrow">MARC ELLIS — INSIGHTS</span>
          <h1 className="bl-hero-title">BLOG.</h1>
          <p className="bl-hero-sub">Stay informed with the latest in HR trends, recruitment strategies, and digital solutions. Expert insights for the GCC market.</p>
        </div>
      </section>

      {/* Filters */}
      <section className="bl-filters-section reveal">
        <div className="bl-container">
          <div className="bl-filters">
            {categories.map(cat => (
              <button
                key={cat}
                className={`bl-filter-btn${activeCategory === cat ? ' active' : ''}`}
                onClick={() => setActiveCategory(cat)}
              >{cat}</button>
            ))}
          </div>
        </div>
      </section>

      {/* Articles */}
      <section className="bl-articles-section">
        <div className="bl-container">
          <div className="bl-articles-grid">
            {filtered.map((article, i) => (
              <Link
                to={`/blog/${article.slug}`}
                className="bl-article-card"
                key={i}
              >
                <div className="bl-card-top">
                  <span className="bl-cat text-mono">{article.cat}</span>
                  <span className="bl-date text-mono">{article.date}</span>
                </div>
                <h3 className="bl-article-title">{article.title}</h3>
                <p className="bl-article-excerpt">{article.excerpt}</p>
                <span className="bl-read-more">Read Article ↗</span>
              </Link>
            ))}
          </div>
          <div className="bl-view-all reveal">
            <a href="https://www.marc-ellis.com/blog/" target="_blank" rel="noopener noreferrer" className="bl-view-all-btn">View All Articles on marc-ellis.com ↗</a>
          </div>
        </div>
      </section>

    </div>
  );
};

export default BlogPage;
