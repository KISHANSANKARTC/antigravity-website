import React, { useEffect, useState } from 'react';
import { useProgress } from '@react-three/drei';
import gsap from 'gsap';
import './LoadingScreen.css';

const LoadingScreen: React.FC = () => {
  const { progress } = useProgress();
  const [isFinished, setIsFinished] = useState(false);

  useEffect(() => {
    if (progress >= 100) {
      const timer = setTimeout(() => {
        gsap.to('.loading-screen', {
          opacity: 0,
          duration: 1,
          ease: 'power3.inOut',
          onComplete: () => setIsFinished(true)
        });
      }, 500);
      return () => clearTimeout(timer);
    }
  }, [progress]);

  if (isFinished) return null;

  return (
    <div className="loading-screen">
      <div className="loading-content">
        <div className="loading-logo">
          <img src="/assets/logo.png" alt="DMS" className="loader-img" />
          <div className="loader-text text-mono">STORYTELLING FOR YOUR BRAND.</div>
        </div>
        <div className="progress-container">
          <div className="progress-bar" style={{ width: `${progress}%` }}></div>
        </div>
        <div className="progress-number text-mono">{Math.round(progress)}%</div>
      </div>
    </div>
  );
};

export default LoadingScreen;
