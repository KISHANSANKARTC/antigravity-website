import React, { useEffect, useRef } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Canvas } from '@react-three/fiber';
import { Preload, Loader } from '@react-three/drei';
import { Suspense } from 'react';

import CustomCursor from './components/CustomCursor';
import Navigation from './components/Navigation';
import LoadingScreen from './components/LoadingScreen';
import Hero from './components/Hero';
import Showreel from './components/Showreel';
import Services from './components/Services';
import Philosophy from './components/Philosophy';
import Portfolio from './components/Portfolio';
import Stats from './components/Stats';
import Contact from './components/Contact';
import Footer from './components/Footer';

// 3D Scene Components
import BackgroundScene from './components/3d/BackgroundScene';

gsap.registerPlugin(ScrollTrigger);

function App() {
  const [scrollY, setScrollY] = React.useState(0);
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 2,
    });
    
    lenisRef.current = lenis;

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    // Sync ScrollTrigger with Lenis
    lenis.on('scroll', (e: any) => {
      ScrollTrigger.update();
      setScrollY(e.animatedScroll);
    });

    gsap.ticker.add((time) => {
      lenis.raf(time * 1000);
    });
    
    gsap.ticker.lagSmoothing(0);

    return () => {
      lenis.destroy();
      gsap.ticker.remove((time) => lenis.raf(time * 1000));
    };
  }, []);

  return (
    <div className="app-container">
      <LoadingScreen />
      <CustomCursor />
      <Navigation />
      
      {/* Global 3D Canvas Background */}
      <div className="canvas-container">
        <Canvas camera={{ position: [0, 0, 5], fov: 45 }} dpr={[1, 2]}>
          <BackgroundScene scrollY={scrollY} />
        </Canvas>
      </div>

      <main>
        <Hero />
        <Showreel />
        <Services />
        <Philosophy />
        <Portfolio />
        <Stats />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}

export default App;
