import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Hero from '../components/Hero';
import HomeIntro from '../components/HomeIntro';
import FeaturedOn from '../components/FeaturedOn';
import Services from '../components/Services';


import MethodologyPreview from '../components/MethodologyPreview';
import Recognition from '../components/Recognition';
import AIFeature from '../components/AIFeature';
import ScrollSequence from '../components/ScrollSequence';
import MoreSection from '../components/MoreSection';
import Contact from '../components/Contact';
import SEO from '../components/SEO';

const Home: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Initial page load scroll to top
    window.scrollTo(0, 0);

    // Create a stacking/sliding effect for sections
    const sections = gsap.utils.toArray('.page-section');
    
    sections.forEach((section: any, i: number) => {
      // Create a reveal effect for each section
      gsap.fromTo(section, 
        { y: '30vh', opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1.2,
          ease: 'power4.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 95%',
            end: 'top 50%',
            scrub: 1,
          }
        }
      );
    });

    return () => {
      ScrollTrigger.getAll().forEach(t => t.kill());
    };
  }, []);

  const homeSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "name": "Marc Ellis",
    "url": "https://www.marcellis.com",
    "potentialAction": {
      "@type": "SearchAction",
      "target": "https://www.marcellis.com/search-jobs?q={search_term_string}",
      "query-input": "required name=search_term_string"
    }
  };

  return (
    <div ref={containerRef} className="home-page-container">
      <SEO 
        title="Marc Ellis — Award-Winning Strategic Talent Partner | UAE, KSA, Qatar"
        description="Marc Ellis is an award-winning strategic talent partner focused within the technology ecosystem. Recruitment, RPO, outsourcing, executive search, managed services, training and AI across the UAE, Saudi Arabia and Qatar."
        canonical="/"
        schema={homeSchema}
      />
      
      <div className="home-sections-stack">
        <HomeIntro />
        <FeaturedOn />
        <Services />


        <MethodologyPreview />
        <Recognition />
        <AIFeature />
        <ScrollSequence />
      </div>
      
      <MoreSection />
      <Contact />
    </div>
  );
};


export default Home;
