import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './ScrollSequence.css';

gsap.registerPlugin(ScrollTrigger);

const frameCount = 40;
const getFramePath = (index: number) => 
  `/assets/sequence/ezgif-frame-${(index + 1).toString().padStart(3, '0')}.jpg`;

const ScrollSequence: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    // Force preload all images in the background so there is no flicker when scrolling
    for (let i = 0; i < frameCount; i++) {
      const preloadImg = new Image();
      preloadImg.src = getFramePath(i);
    }

    const container = containerRef.current;
    if (!container || !imgRef.current) return;

    const seq = { frame: 0 };

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: container,
          start: 'top top',
          end: `+=${frameCount * 100}px`,
          pin: true,
          scrub: true,
          anticipatePin: 1
        }
      });

      tl.to(seq, {
        frame: frameCount - 1,
        snap: 'frame',
        ease: 'none',
        onUpdate: () => {
          if (imgRef.current) {
            const frameIndex = Math.min(frameCount - 1, Math.max(0, Math.round(seq.frame)));
            imgRef.current.src = getFramePath(frameIndex);
          }
        }
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="scroll-seq-container" id="in-action">
      <div className="scroll-seq-sticky">
        
        {/* Replaced Canvas with a highly reliable standard HTML image tag */}
        <div className="scroll-seq-img-wrapper">
          <img 
            ref={imgRef} 
            src={getFramePath(0)} 
            alt="Marc Ellis Sequence Frame" 
            className="scroll-seq-image"
          />
        </div>
        
        <div className="scroll-seq-overlay" style={{ zIndex: 10 }}>
          <p className="seq-label text-mono">MARC ELLIS IN ACTION</p>
          <h2 className="seq-headline">
            Where ambition<br />meets opportunity.
          </h2>
        </div>
      </div>
    </div>
  );
};

export default ScrollSequence;
