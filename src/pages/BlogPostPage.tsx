import React, { useEffect, useRef } from 'react';
import { useParams, Link } from 'react-router-dom';
import gsap from 'gsap';
import { blogPosts } from '../data/blogData';
import './SubPage.css';
import './BlogPostPage.css';

const BlogPostPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const containerRef = useRef<HTMLDivElement>(null);

  const post = blogPosts.find(p => p.slug === slug);

  useEffect(() => {
    window.scrollTo(0, 0);
    if (!containerRef.current) return;

    gsap.fromTo('.bp-hero-title', { opacity: 0, y: 50 }, { opacity: 1, y: 0, duration: 1.2, ease: 'power3.out', delay: 0.1 });
    gsap.fromTo('.bp-hero-meta',  { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 1,   ease: 'power3.out', delay: 0.3 });

    containerRef.current.querySelectorAll('.reveal').forEach(el => {
      gsap.fromTo(el, { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.9, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 85%' } });
    });
  }, [slug]);

  if (!post) {
    return (
      <div className="bp-wrap" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100vh' }}>
        <h1 style={{ color: 'var(--color-marigold)' }}>Article Not Found.</h1>
      </div>
    );
  }

  return (
    <div className="bp-wrap" ref={containerRef}>

      {/* Hero */}
      <section className="bp-hero">
        <div className="bp-hero-bg">
          <div className="bp-orb bp-orb-1" />
          <div className="bp-orb bp-orb-2" />
          <div className="bp-grid-overlay" />
        </div>
        <div className="bp-container bp-hero-content">
          <Link to="/media/blog" className="bp-back-link text-mono">← Back to Blog</Link>
          <div className="bp-hero-meta text-mono">
            <span className="marigold-text">{post.cat}</span>
            <span className="bp-meta-dot">•</span>
            <span>{post.date}</span>
            <span className="bp-meta-dot">•</span>
            <span>By {post.author}</span>
          </div>
          <h1 className="bp-hero-title">{post.title}</h1>
        </div>
      </section>

      {/* Content */}
      <section className="bp-content-section">
        <div className="bp-container">
          <div className="bp-article-body">
            <p className="bp-lead reveal">{post.excerpt}</p>
            
            <div className="bp-hologram-visual reveal">
              <div className="bp-holo-ring" />
              <div className="bp-holo-core" />
            </div>

            <p className="reveal">
              The use of emerging technologies in recruitment allows for objective behavioral analysis as well as predictive analytics which leads to a more diverse, inclusive, and highly talented workforce.
              This transition from traditional methods to advanced algorithmic processes represents a paradigm shift in how we discover and nurture talent.
            </p>

            <h2 className="reveal">The Digital Revolution in The Recruitment Industry</h2>
            <p className="reveal">
              Technology integration has improved the way companies attract, evaluate, and onboard employees. By automating the mundane processes and giving you a clear and objective view of the candidate's expertise and skills, these technologies have made the recruitment processes more efficient and free from human errors and biases.
            </p>

            <blockquote className="bp-quote reveal">
              "By focusing on data-driven insights rather than subjective judgments, these technologies ensure your hiring processes are as fair as they can be."
            </blockquote>

            <h2 className="reveal">Predictive Hiring and Data Analytics</h2>
            <p className="reveal">
              Recruitment analytics and predictive hiring have also become key in the recruitment industry. Recruiters can use previous data to identify trends and measure the success of their current strategies. Moreover, it is now possible for recruiters to forecast candidate performance by analyzing their previous data and performance metrics.
            </p>

            <div className="bp-cta-box reveal">
              <h3>Read the full insight</h3>
              <p>Explore the complete original article and more resources on the Marc Ellis platform.</p>
              <a href={post.url} target="_blank" rel="noopener noreferrer" className="bp-btn">Read Original Article ↗</a>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
};

export default BlogPostPage;
