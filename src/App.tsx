import React, { useEffect, useRef } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Canvas } from '@react-three/fiber';
import { Suspense } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';

// Global Styles
import './index.css';

// Layout & Components
import CustomCursor from './components/CustomCursor';
import Header from './components/Header';
import Navigation from './components/Navigation';
import LoadingScreen from './components/LoadingScreen';
import Footer from './components/Footer';
import HashScroll from './components/HashScroll';
import Hero from './components/Hero';


// Pages
import Home from './pages/Home';
import AboutPage from './pages/AboutPage';
import ServicesOverviewPage from './pages/ServicesOverviewPage';
import RecruitmentPage from './pages/RecruitmentPage';
import RPOPage from './pages/RPOPage';
import OutsourcingPage from './pages/OutsourcingPage';
import ExecutiveSearchPage from './pages/ExecutiveSearchPage';
import ManagedServicesPage from './pages/ManagedServicesPage';
import AcademyPage from './pages/AcademyPage';
import AISolutionsPage from './pages/AISolutionsPage';
import MethodologyPage from './pages/MethodologyPage';
import SearchJobsPage from './pages/SearchJobsPage';
import JobDetailPage from './pages/JobDetailPage';
import ContactPage from './pages/ContactPage';
import HRServicesPage from './pages/HRServicesPage';

// Other Pages
import MediaPage from './pages/MediaPage';
import MetaversePage from './pages/MetaversePage';
import AwardsPage from './pages/AwardsPage';
import GreatPlacePage from './pages/GreatPlacePage';
import BlogPage from './pages/BlogPage';
import BlogPostPage from './pages/BlogPostPage';
import MeetTeamPage from './pages/MeetTeamPage';
import TestimonialsPage from './pages/TestimonialsPage';
import WorkForUsPage from './pages/WorkForUsPage';
import MessagePage from './pages/MessagePage';
import ContactMediaPage from './pages/ContactMediaPage';

// 3D Scene Components
import BackgroundScene from './components/3d/BackgroundScene';

// Extend window so TypeScript is happy
declare global {
  interface Window { __lenis?: Lenis; }
}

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
    window.__lenis = lenis;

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
      window.__lenis = undefined;
      gsap.ticker.remove((time) => lenis.raf(time * 1000));
    };
  }, []);

  const location = useLocation();

  useEffect(() => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { immediate: true });
    }
    window.scrollTo(0, 0);
    setScrollY(0);
  }, [location.pathname]);

  return (
    <div className="app-container">
      <LoadingScreen key={location.pathname} />
      <Header />
      <CustomCursor />
      <Navigation />
      <ScrollTracker setScrollY={setScrollY} />
      <HashScroll />
      
      <div className="canvas-container" key={`canvas-${location.pathname}`}>
        <Canvas camera={{ position: [0, 0, 5], fov: 45 }} dpr={[1, 2]}>
          <Suspense fallback={null}>
            <BackgroundScene scrollY={scrollY} />
          </Suspense>
        </Canvas>
      </div>

      <main>
        <Hero key={`hero-${location.pathname}`} />
        <Routes location={location} key={location.pathname}>



          <Route path="/" element={<Home />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/about/team" element={<MeetTeamPage />} />
          <Route path="/about/testimonials" element={<TestimonialsPage />} />
          <Route path="/about/careers" element={<WorkForUsPage />} />
          <Route path="/about/message" element={<MessagePage />} />
          
          {/* Services Group */}
          <Route path="/services" element={<ServicesOverviewPage />} />
          <Route path="/services/recruitment" element={<RecruitmentPage />} />
          <Route path="/services/rpo" element={<RPOPage />} />
          <Route path="/services/outsourcing" element={<OutsourcingPage />} />
          <Route path="/services/executive-search" element={<ExecutiveSearchPage />} />
          <Route path="/services/managed-services" element={<ManagedServicesPage />} />
          <Route path="/services/training" element={<AcademyPage />} />
          <Route path="/services/ai-solutions" element={<AISolutionsPage />} />

          <Route path="/methodology" element={<MethodologyPage />} />
          
          {/* Jobs Group */}
          <Route path="/jobs" element={<SearchJobsPage />} />
          <Route path="/jobs/:slug" element={<JobDetailPage />} />
          
          <Route path="/contact" element={<ContactPage />} />

          {/* Legacy/Media routes */}
          <Route path="/media" element={<MediaPage />} />
          <Route path="/media/metaverse" element={<MetaversePage />} />
          <Route path="/media/awards" element={<AwardsPage />} />
          <Route path="/media/great-place-to-work" element={<GreatPlacePage />} />
          <Route path="/media/blog" element={<BlogPage />} />
          <Route path="/blog/:slug" element={<BlogPostPage />} />
          <Route path="/media/contact" element={<ContactMediaPage />} />
          
          {/* Old routes redirects can be added if needed */}
          <Route path="/recruitment" element={<RecruitmentPage />} />
          <Route path="/academy" element={<AcademyPage />} />
          <Route path="/hr-services" element={<HRServicesPage />} />
          <Route path="/search-jobs" element={<SearchJobsPage />} />
          <Route path="/solutions" element={<ServicesOverviewPage />} />
        </Routes>
      </main>

      <Footer />
    </div>
  );
}

function ScrollTracker({ setScrollY }: { setScrollY: (y: number) => void }) {
  const location = useLocation();
  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [setScrollY]);
  return null;
}

export default App;
