import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Link } from 'react-router-dom';
import './Portfolio.css';

const projects = [
  {
    id: 1,
    title: "SEARCH JOBS",
    subtitle: "Global Opportunities / Career Growth",
    description: "Find your next career move within our extensive network of local and international partners. We connect talent with the world's most innovative tech hubs.",
    image: "/assets/marcellis-1.png",
    category: "CAREERS",
    link: "https://marcellis.com/jobs"
  },
  {
    id: 2,
    title: "SOLUTIONS",
    subtitle: "HR / Recruitment / Outsourcing",
    description: "Tailored corporate solutions to streamline your talent acquisition and operational efficiency. From RPO to executive search, we deliver excellence.",
    image: "/assets/marcellis-2.JPG",
    category: "CORPORATE",
    link: "https://marcellis.com/solutions"
  },
  {
    id: 3,
    title: "ABOUT US",
    subtitle: "Our Mission / Values / Team",
    description: "An award-winning corporation dedicated to transforming the talent landscape in the UAE and KSA. Meet the team driving the digital revolution.",
    image: "/assets/marcellis-4.JPG",
    category: "CORPORATION",
    link: "/about"
  },
  {
    id: 4,
    title: "MEDIA",
    subtitle: "News / Events / Press Releases",
    description: "Stay updated with the latest industry insights and corporate announcements from Marc Ellis. Explore our Metaverse and tech ventures.",
    image: "/assets/phil-newest-3.png",
    category: "PRESS",
    link: "https://marcellis.com/media"
  }
];

const Portfolio: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const itemsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    if (!sectionRef.current) return;

    itemsRef.current.forEach((item, i) => {
      if (!item) return;

      const imageWrapper = item.querySelector('.portfolio-list-media');
      const title = item.querySelector('.portfolio-list-title');
      const textElements = item.querySelectorAll('.portfolio-list-num, .portfolio-list-subtitle, .portfolio-list-description, .portfolio-list-link');

      // Title character reveal
      if (title) {
        const text = title.textContent || "";
        title.innerHTML = text.split("").map(char => `<span class="char">${char === " " ? "&nbsp;" : char}</span>`).join("");
        
        gsap.fromTo(title.querySelectorAll('.char'),
          { opacity: 0, y: 30, rotateX: -90 },
          {
            opacity: 1, y: 0, rotateX: 0,
            duration: 0.8,
            stagger: 0.02,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: item,
              start: 'top 85%',
            }
          }
        );
      }

      // Staggered text fade in
      gsap.fromTo(textElements,
        { opacity: 0, y: 20 },
        {
          opacity: 1, y: 0,
          duration: 1,
          stagger: 0.1,
          delay: 0.3,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: item,
            start: 'top 85%',
          }
        }
      );

      // Entrance animation for media container
      gsap.fromTo(imageWrapper,
        { 
          clipPath: 'inset(100% 0% 0% 0%)',
          rotateY: i % 2 === 0 ? 15 : -15,
          scale: 0.9,
          z: -100
        },
        {
          clipPath: 'inset(0% 0% 0% 0%)',
          rotateY: 0,
          scale: 1,
          z: 0,
          duration: 1.8,
          ease: 'expo.out',
          scrollTrigger: {
            trigger: item,
            start: 'top 80%',
          }
        }
      );
    });

    // Ambient floating shapes
    const shapes = sectionRef.current.querySelectorAll('.ambient-shape');
    shapes.forEach((shape, _i) => {
      gsap.to(shape, {
        y: 'random(-100, 100)',
        x: 'random(-50, 50)',
        rotation: 'random(-45, 45)',
        duration: 'random(10, 20)',
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut'
      });
    });

    return () => {
      ScrollTrigger.getAll().forEach(t => t.kill());
    };
  }, []);

  const handleMouseMove = (e: React.MouseEvent, index: number) => {
    const item = itemsRef.current[index];
    if (!item) return;
    const media = item.querySelector('.portfolio-list-media') as HTMLElement;
    if (!media) return;

    const rect = media.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    
    const rotateX = ((y - centerY) / centerY) * -10;
    const rotateY = ((x - centerX) / centerX) * 10;

    gsap.to(media, {
      rotateX,
      rotateY,
      scale: 1.05,
      duration: 0.6,
      ease: "power2.out"
    });
  };

  const handleMouseLeave = (index: number) => {
    const item = itemsRef.current[index];
    if (!item) return;
    const media = item.querySelector('.portfolio-list-media');
    if (!media) return;

    gsap.to(media, {
      rotateX: 0,
      rotateY: 0,
      scale: 1,
      duration: 0.8,
      ease: "power3.out"
    });
  };

  return (
    <section id="portfolio" className="portfolio-list-section" ref={sectionRef}>
      {/* Ambient background elements */}
      <div className="portfolio-ambient">
        <div className="ambient-shape shape-1"></div>
        <div className="ambient-shape shape-2"></div>
        <div className="ambient-shape shape-3"></div>
      </div>

      <div className="portfolio-list-header">
        <h2 className="heading-large footer-animate">OUR REACH</h2>
        <div className="text-mono marigold-text footer-animate">STRATEGIC TALENT PARTNER</div>
      </div>
      
      <div className="portfolio-list-container">
        {projects.map((project, i) => (
          <div 
            className="portfolio-list-item" 
            key={project.id}
            ref={el => { itemsRef.current[i] = el; }}
          >
            <div 
              className="portfolio-list-media hoverable"
              onMouseMove={(e) => handleMouseMove(e, i)}
              onMouseLeave={() => handleMouseLeave(i)}
            >
              <div className="portfolio-list-image-wrapper">
                <img src={project.image} alt={project.title} className="portfolio-list-image" />
                <div className="portfolio-list-overlay"></div>
              </div>
            </div>

            <div className="portfolio-list-content">
              <div className="portfolio-list-text">
                <span className="portfolio-list-num text-mono">0{project.id}</span>
                <h3 className="portfolio-list-title">{project.title}</h3>
                <p className="portfolio-list-subtitle text-mono marigold-text">{project.subtitle}</p>
                <p className="portfolio-list-description">{project.description}</p>
                
                {project.link.startsWith('/') ? (
                  <Link to={project.link} className="portfolio-list-link hoverable">
                    VIEW DETAILS ↗
                  </Link>
                ) : (
                  <a href={project.link} target="_blank" rel="noopener noreferrer" className="portfolio-list-link hoverable">
                    VIEW DETAILS ↗
                  </a>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Portfolio;
