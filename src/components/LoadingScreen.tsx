import React, { useEffect, useState } from 'react';
import { useProgress } from '@react-three/drei';
import gsap from 'gsap';
import './LoadingScreen.css';

const LoadingScreen: React.FC = () => {
  const { progress } = useProgress();
  const [isFinished, setIsFinished] = useState(false);

  useEffect(() => {
    // Safety timeout: dismiss loading screen after 5 seconds no matter what
    const safetyTimer = setTimeout(() => {
      dismiss();
    }, 5000);

    if (progress >= 100) {
      const timer = setTimeout(() => {
        dismiss();
      }, 150); // Reduced from 500ms to 150ms
      return () => {
        clearTimeout(timer);
        clearTimeout(safetyTimer);
      };
    }
    return () => clearTimeout(safetyTimer);
  }, [progress]);

  const dismiss = () => {
    gsap.to('.loading-screen', {
      opacity: 0,
      duration: 0.4, // Reduced from 1s to 0.4s
      ease: 'power2.inOut',
      onComplete: () => setIsFinished(true)
    });
  };

  if (isFinished) return null;

  return (
    <div className="loading-screen">
      <div className="loading-content">
        <div className="loading-logo">
          <img src="/assets/logo.png" alt="Marc Ellis" className="loader-img" />
          <div className="loader-text text-mono">CONNECTING TALENT.</div>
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
