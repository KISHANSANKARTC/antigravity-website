import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import SEO from '../components/SEO';
import SectionEyebrow from './SectionEyebrow';
import SectionWatermark from './SectionWatermark';
import '../pages/SubPage.css';

interface SubPageProps {
  title: string;
  subtitle: string;
  content: React.ReactNode;
  seoTitle: string;
  seoDesc: string;
  canonical: string;
  schema?: object;
}

const SubPageTemplate: React.FC<SubPageProps> = ({ 
  title, 
  subtitle, 
  content, 
  seoTitle, 
  seoDesc, 
  canonical, 
  schema 
}) => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;
    
    // Animate the intro text immediately on mount without ScrollTrigger
    // because it's always at the top of the page.
    const elements = containerRef.current.querySelectorAll('.reveal-text');
    gsap.fromTo(elements,
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 1, stagger: 0.15, ease: 'power3.out', delay: 0.2 }
    );
    
    window.scrollTo(0, 0);
  }, [title]);

  return (
    <div className="sub-page" ref={containerRef}>
      <SEO title={seoTitle} description={seoDesc} canonical={canonical} schema={schema} />
      <div className="sub-container">


        {/* Content starts after the hero */}
        <section className="sub-content-intro">
          <div className="reveal-text">
            <SectionEyebrow text="Solutions" large={true} />
          </div>
          <h1 className="reveal-text" dangerouslySetInnerHTML={{ __html: title }} />
          <p className="reveal-text subtitle">{subtitle}</p>
        </section>
        
        <div className="subpage-content-wrapper">
          {content}
        </div>
      </div>
    </div>
  );
};

export default SubPageTemplate;
