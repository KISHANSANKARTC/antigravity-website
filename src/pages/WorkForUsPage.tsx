import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import SubPageTemplate from '../components/SubPageTemplate';
import AboutNav from '../components/AboutNav';

gsap.registerPlugin(ScrollTrigger);

const WorkForUsPage: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const ctx = gsap.context(() => {
      // Parallax for images
      gsap.utils.toArray('.parallax-img').forEach((img: any) => {
        gsap.to(img, {
          yPercent: 20,
          ease: "none",
          scrollTrigger: {
            trigger: img,
            start: "top bottom",
            end: "bottom top",
            scrub: true
          }
        });
      });

      // Stagger reveal for grid items
      gsap.from('.feature-card', {
        y: 60,
        opacity: 0,
        duration: 1,
        stagger: 0.2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: '.features-grid',
          start: "top 80%"
        }
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef}>
      <AboutNav />
      <SubPageTemplate
        title="WORK<br/>FOR US."
        subtitle="Excellent! You’re on the threshold of becoming part of our expanding family. Embark on this exciting journey with us today!"
        seoTitle="Work for us | Careers at Marc Ellis"
        seoDesc="Join the Marc Ellis team. Discover dynamic opportunities, competitive salaries, and a culture of innovation."
        canonical="/about/careers"
        content={
          <div className="work-for-us-content">
            {/* Intro Section with Image */}
            <section className="sub-section grid-2 align-center">
              <div className="reveal-text">
                <p className="lede" style={{ fontSize: '1.8rem', lineHeight: 1.4, marginBottom: '2rem', color: '#fff' }}>
                  Joining the Marc Ellis team opens a unique vantage point in the recruitment industry, 
                  offering a fresh and distinct perspective.
                </p>
                <p style={{ color: '#aaa', fontSize: '1.2rem' }}>
                  Collaborating with a range of organizations, from innovative startups to the region’s 
                  largest technology firms, you’ll gain invaluable insights into the highest standards of recruitment.
                </p>
              </div>
              <div className="reveal-img-container" style={{ borderRadius: '24px', overflow: 'hidden', height: '500px' }}>
                <img 
                  src="/assets/work/IMG_1092@2x.jpg.webp" 
                  alt="Life at Marc Ellis" 
                  className="parallax-img" 
                  style={{ width: '100%', height: '120%', objectFit: 'cover' }} 
                />
              </div>
            </section>

            {/* Core Values Section */}
            <section className="sub-section bg-darker" style={{ padding: '12rem 0' }}>
              <div className="features-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '6rem' }}>
                <div className="feature-card">
                  <h2 className="marigold-text text-mono" style={{ marginBottom: '1rem' }}>01 / Growth</h2>
                  <h3 className="heading-large" style={{ fontSize: '3rem', marginBottom: '2rem' }}>Partner with Excellence</h3>
                  <p style={{ fontSize: '1.3rem', color: '#aaa', lineHeight: 1.6 }}>
                    The Marc Ellis team is composed of the industry’s finest recruitment professionals. 
                    Collaborating with such distinguished talent offers an exceptional opportunity to 
                    refine your skills and reach new heights of performance.
                  </p>
                </div>
                <div className="feature-card" style={{ marginTop: '4rem' }}>
                  <h2 className="marigold-text text-mono" style={{ marginBottom: '1rem' }}>02 / Culture</h2>
                  <h3 className="heading-large" style={{ fontSize: '3rem', marginBottom: '2rem' }}>Play Hard, Work Hard</h3>
                  <p style={{ fontSize: '1.3rem', color: '#aaa', lineHeight: 1.6 }}>
                    From celebrating birthdays to frequent social gatherings and team outings, 
                    we believe in the importance of unwinding and fostering a convivial atmosphere. 
                    Work-life balance is at our heart.
                  </p>
                  <img 
                    src="/assets/work/Mask-Group-25@2x.jpg.jpeg" 
                    alt="Team Outing" 
                    style={{ width: '100%', marginTop: '3rem', borderRadius: '16px', filter: 'grayscale(0.5)' }} 
                  />
                </div>
              </div>
            </section>

            {/* Compensation & Future Section */}
            <section className="sub-section grid-2 align-center" style={{ gap: '8rem' }}>
               <div className="reveal-img-container" style={{ borderRadius: '24px', overflow: 'hidden', height: '600px' }}>
                <img 
                  src="/assets/work/sq.jpg.jpeg" 
                  alt="Future Tech" 
                  className="parallax-img" 
                  style={{ width: '100%', height: '120%', objectFit: 'cover' }} 
                />
              </div>
              <div className="reveal-text">
                <h3 className="heading-large" style={{ fontSize: '3rem', marginBottom: '2rem' }}>Reward & Innovation</h3>
                <p style={{ marginBottom: '2rem', fontSize: '1.2rem', color: '#aaa' }}>
                  We offer competitive salaries and an uncapped commission structure. 
                  Beyond compensation, we offer exclusive opportunities to engage with 
                  the latest advancements, including the burgeoning realm of the metaverse.
                </p>
                <div style={{ display: 'flex', gap: '2rem', marginTop: '4rem' }}>
                  <div style={{ borderLeft: '2px solid var(--color-marigold)', paddingLeft: '2rem' }}>
                    <h4 style={{ color: '#fff', fontSize: '1.5rem', marginBottom: '0.5rem' }}>Uncapped</h4>
                    <p className="text-mono" style={{ fontSize: '0.7rem' }}>Commissions</p>
                  </div>
                  <div style={{ borderLeft: '2px solid var(--color-marigold)', paddingLeft: '2rem' }}>
                    <h4 style={{ color: '#fff', fontSize: '1.5rem', marginBottom: '0.5rem' }}>Future</h4>
                    <p className="text-mono" style={{ fontSize: '0.7rem' }}>Metaverse Ready</p>
                  </div>
                </div>
              </div>
            </section>

            {/* Closing CTA */}
            <section className="sub-section cta-centered" style={{ textAlign: 'center', padding: '15rem 0' }}>
              <div className="reveal-text">
                <h2 className="heading-massive" style={{ fontSize: 'clamp(3rem, 10vw, 8rem)', marginBottom: '3rem' }}>
                  YOUR FUTURE<br/>AWAITS.
                </h2>
                <p style={{ maxWidth: '800px', margin: '0 auto 5rem auto', fontSize: '1.6rem', color: 'rgba(255,255,255,0.7)' }}>
                  Are you prepared to embrace your potential and journey into an exciting future? 
                  Take that pivotal step forward with Marc Ellis.
                </p>
                <button className="btn-primary" style={{ padding: '2rem 5rem', fontSize: '1.2rem' }}>
                  UPLOAD YOUR CV
                  <span className="btn-arrow">→</span>
                </button>
              </div>
            </section>
          </div>
        }
      />
    </div>
  );
};

export default WorkForUsPage;
