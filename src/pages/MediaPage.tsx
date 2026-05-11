import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { useNavigate } from 'react-router-dom';
import './MediaPage.css';

const mediaItems = [
  { id: '01', tag: 'INNOVATION', title: 'METAVERSE.', desc: "The UAE's first recruitment & training company in the metaverse — hiring talent for public and private companies in the digital realm.", path: '/media/metaverse', symbol: '◈' },
  { id: '02', tag: 'RECOGNITION', title: 'AWARDS.', desc: 'Recognized by the most prestigious recruitment industry awarding bodies for excellence and innovation across the GCC.', path: '/media/awards', symbol: '◆' },
  { id: '03', tag: 'CULTURE', title: 'GREAT PLACE\nTO WORK.', desc: 'Certified and recognized for our commitment to an inclusive, empowering, and growth-oriented culture — where careers are truly built.', path: '/media/great-place-to-work', symbol: '◉' },
  { id: '04', tag: 'INSIGHTS', title: 'BLOG.', desc: 'Expert perspectives on recruitment trends, HR best practices, digital transformation and career development across the Middle East.', path: '/media/blog', symbol: '◎' },
  { id: '05', tag: 'CONNECT', title: 'GET IN\nTOUCH.', desc: 'We welcome new clients seeking consultative assistance. Arrange a call back or a meeting with our team at your convenience.', path: '/media/contact', symbol: '◐' },
];

const MediaPage: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const triggerRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    window.scrollTo(0, 0);
    if (!sectionRef.current || !triggerRef.current) return;

    gsap.fromTo('.media-page-hero h1', { opacity: 0, y: 60 }, { opacity: 1, y: 0, duration: 1.2, ease: 'power3.out', delay: 0.2 });
    gsap.fromTo('.media-page-hero p',  { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 1,   ease: 'power3.out', delay: 0.5 });

    const panels = triggerRef.current.querySelectorAll('.media-panel');
    const totalMove = -(panels.length - 1) * 100;

    const pin = gsap.fromTo(triggerRef.current,
      { x: 0 },
      {
        x: `${totalMove}vw`,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          pin: true, scrub: 1,
          start: 'top top',
          end: `+=${panels.length * 800}`,
        }
      }
    );

    panels.forEach((panel) => {
      gsap.fromTo(panel.querySelectorAll('.media-panel-anim'),
        { opacity: 0, y: 40 },
        { opacity: 1, y: 0, duration: 0.8, stagger: 0.1, ease: 'power3.out',
          scrollTrigger: { trigger: panel, containerAnimation: pin, start: 'left 80%' }
        }
      );
    });

    return () => { pin.kill(); };
  }, []);

  return (
    <>
      <div className="media-page-hero">
        <span className="text-mono media-page-eyebrow">MARC ELLIS — MEDIA</span>
        <h1>MEDIA.</h1>
        <p>Stories, recognition and insights from inside Marc Ellis.</p>
      </div>

      <section className="media-scroll-wrapper" ref={sectionRef}>
        <div className="media-panels-track" ref={triggerRef}>
          {mediaItems.map((item) => (
            <div className="media-panel" key={item.id}>
              <div className="media-panel-inner">
                <span className="media-panel-symbol">{item.symbol}</span>
                <div className="media-panel-content">
                  <div className="media-panel-left">
                    <span className="media-panel-anim text-mono media-panel-num">[{item.id}/05]</span>
                    <span className="media-panel-anim text-mono media-panel-tag">{item.tag}</span>
                    <h2 className="media-panel-anim media-panel-title whitespace-pre-line">{item.title}</h2>
                    <p className="media-panel-anim media-panel-desc">{item.desc}</p>
                    <button
                      className="media-panel-anim media-panel-cta"
                      onClick={() => navigate(item.path)}
                      id={`media-cta-${item.id}`}
                    >
                      Explore ↗
                    </button>
                  </div>
                  <div className="media-panel-right">
                    <div className="media-panel-orb">
                      <div className="media-orb-ring ring-a" />
                      <div className="media-orb-ring ring-b" />
                      <div className="media-orb-ring ring-c" />
                      <div className="media-orb-core" />
                    </div>
                  </div>
                </div>
                <div className="media-panel-dots">
                  {mediaItems.map((_, di) => (
                    <span key={di} className={`media-dot${di === parseInt(item.id) - 1 ? ' active' : ''}`} />
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
};

export default MediaPage;
