import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import SectionEyebrow from './SectionEyebrow';
import './Services.css';

gsap.registerPlugin(ScrollTrigger);

const servicesData = [
  { id: "01", title: "Recruitment Solutions",   link: "/services/recruitment",     desc: "Permanent and contract hiring through two engagement models — contingent and retained.", img: "/assets/images/DSC00742.JPG",       tag: "TALENT ACQUISITION" },
  { id: "02", title: "HR as a Service · RPO",   link: "/services/rpo",             desc: "Marc Ellis acts as an extension of your recruitment team. Reducing time-to-hire by 55%.",  img: "/assets/images/DSC01220.jpg", tag: "EMBEDDED RECRUITMENT" },
  { id: "03", title: "Outsourcing Solutions",   link: "/services/outsourcing",     desc: "Agile, compliant, scalable workforce solutions across the UAE, KSA and Qatar.",             img: "/assets/images/DSC01250.JPG",        tag: "WORKFORCE SCALE" },
  { id: "04", title: "Executive Search",        link: "/services/executive-search",desc: "A retained, exclusive search process for senior leadership and board appointments.",        img: "/assets/images/DSC04065.JPG", tag: "C-SUITE & BOARD" },
  { id: "05", title: "Managed Services",        link: "/services/managed-services",desc: "Adaptable staff augmentation and full-scope IT project delivery.",                          img: "/assets/images/DSC04081-8.JPG",      tag: "STAFF AUGMENTATION" },
  { id: "06", title: "Training Academy",        link: "/services/training",        desc: "A hands-on academy with world-class trainers and certification bodies.",                     img: "/assets/images/DSC04094.JPG",         tag: "SKILLS DEVELOPMENT" },
  { id: "07", title: "AI Agent Solutions",      link: "/services/ai-solutions",    desc: "Pioneers in applying AI to recruitment and operations. Anchored by Onyx.",                  img: "/assets/images/DSC04108.JPG",        tag: "FRONTIER TECH" },
];

const N = servicesData.length;

const Services: React.FC = () => {
  const containerRef  = useRef<HTMLDivElement>(null);
  const rightPanelRef = useRef<HTMLDivElement>(null);
  const counterRef    = useRef<HTMLSpanElement>(null);
  const progressRef   = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    const rightPanel = rightPanelRef.current;
    if (!container || !rightPanel) return;

    // Use a single ScrollTrigger to pin the section and translate the right panel
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: container,
        start: "top top",
        end: () => `+=${window.innerWidth * N}`, 
        scrub: 0.5,
        pin: true,
        anticipatePin: 1,
        snap: {
          snapTo: 1 / (N - 1),
          duration: { min: 0.2, max: 0.5 },
          delay: 0.1,
          ease: "power2.inOut"
        },
        invalidateOnRefresh: true,
      }
    });

    // Animate the right panel horizontally
    tl.to(rightPanel, {
      x: () => -(rightPanel.scrollWidth - rightPanel.clientWidth),
      ease: "none"
    }, 0);

    // Animate the progress bar
    if (progressRef.current) {
      tl.fromTo(progressRef.current, 
        { width: `${(1 / N) * 100}%` },
        { width: '100%', ease: "none" },
        0
      );
    }

    // Update nav dots and counter
    tl.eventCallback("onUpdate", () => {
      const progress = tl.progress();
      const rawIndex = progress * N;
      const currentIndex = Math.min(Math.floor(rawIndex), N - 1);

      document.querySelectorAll('.services-sticky .svc-dot').forEach((d, i) => {
        d.classList.toggle('active', i === currentIndex);
      });

      if (counterRef.current) {
        counterRef.current.innerText = `0${currentIndex + 1}`;
      }
    });

    // 3D Stacking/Rotating effect for each card
    const cards = gsap.utils.toArray<HTMLElement>('.svc-card');
    cards.forEach((card, i) => {
      // Rotation and entrance effect
      tl.fromTo(card, 
        { rotateY: 35, scale: 0.8, opacity: 0.3, transformPerspective: 1200 },
        { 
          rotateY: 0, 
          scale: 1, 
          opacity: 1,
          duration: 1,
          ease: "none",
          scrollTrigger: {
            trigger: card,
            containerAnimation: tl,
            start: "left 90%",
            end: "left 20%",
            scrub: true,
          }
        }, 
        0
      );

      // Exit effect
      tl.to(card, {
        rotateY: -35,
        scale: 0.8,
        opacity: 0.3,
        ease: "none",
        scrollTrigger: {
          trigger: card,
          containerAnimation: tl,
          start: "right 80%",
          end: "right 10%",
          scrub: true,
        }
      }, 0);
    });

    // Parallax effect on card images
    tl.to(".svc-card-img-wrap img", {
      scale: 1.2,
      x: "10%",
      ease: "none"
    }, 0);

    return () => {
      ScrollTrigger.getAll().forEach(t => {
        if (t.vars.trigger === container) t.kill();
      });
    };
  }, []);

  return (
    <div ref={containerRef} className="services-scroll-container" id="services">
      <div className="services-sticky">

        {/* ── Left panel: persistent info ── */}
        <div className="svc-left">
          <SectionEyebrow text="Services" large={true} />
          <h2 className="svc-main-heading">
            Seven services<br />across the talent<br />lifecycle.
          </h2>
          <p className="svc-main-body">
            From a single senior hire to a fully outsourced delivery team.
          </p>

          <div className="svc-progress-wrap">
            <div className="svc-counter">
              <span ref={counterRef}>01</span>
              <span className="svc-total"> / 0{N}</span>
            </div>
            <div className="svc-progress-track">
              <div className="svc-progress-bar" ref={progressRef} />
            </div>
          </div>

          <div className="svc-nav-dots">
            {servicesData.map((_, i) => (
              <div key={i} className={`svc-dot${i === 0 ? ' active' : ''}`} />
            ))}
          </div>
        </div>

        {/* ── Right panel: stacked horizontal cards ── */}
        <div className="svc-right-wrapper">
          <div className="svc-right" ref={rightPanelRef}>
            {servicesData.map((svc) => (
              <div key={svc.id} className="svc-card">
                {/* Image half */}
                <div className="svc-card-img-wrap">
                  <img src={svc.img} alt={svc.title} />
                  <div className="svc-card-img-overlay" />
                </div>

                {/* Text half */}
                <div className="svc-card-body">
                  <span className="svc-card-tag text-mono">{svc.tag}</span>
                  <div className="svc-card-num text-mono">{svc.id}</div>
                  <h3 className="svc-card-title">{svc.title}</h3>
                  <p className="svc-card-desc">{svc.desc}</p>
                  <Link to={svc.link} className="svc-card-link">
                    <span>Explore Solution</span>
                    <span className="svc-link-arrow">→</span>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};

export default Services;
