import { useState, useEffect } from 'react';
import Lenis from 'lenis';
import { Navigation } from './components/layout/Navigation';
import { CustomCursor } from './components/layout/CustomCursor';
import { Hero } from './components/hero/Hero';
import { WorkSection } from './components/work/WorkSection';
import { ProjectModal } from './components/work/ProjectModal';
import { ExperimentsSection } from './components/experiments/ExperimentsSection';
import { AboutSection } from './components/about/AboutSection';
import { ServicesSection } from './components/services/ServicesSection';
import { Footer } from './components/footer/Footer';
import { ProjectInquiryModal } from './components/footer/ProjectInquiryModal';
import type { CursorState, Project } from './types';
import { experimentsData } from './data/experiments';
import { LabModal } from './components/experiments/LabModal';

export function App() {
  const [cursorState, setCursorState] = useState<CursorState>('default');
  const [customCursorText, setCustomCursorText] = useState<string | undefined>(undefined);
  const [activeSection, setActiveSection] = useState('hero');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [isInquiryOpen, setIsInquiryOpen] = useState(false);
  const [labOpenExp, setLabOpenExp] = useState(experimentsData[0] || null);
  const [isLabModalOpen, setIsLabModalOpen] = useState(false);

  // Initialize Lenis smooth scroll
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      smoothWheel: true,
    });

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    // Track active section on scroll
    const sections = ['hero', 'work', 'experiments', 'about', 'services', 'contact'];
    const handleScroll = () => {
      const scrollPos = window.scrollY + window.innerHeight / 3;
      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);

    return () => {
      lenis.destroy();
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const handleHoverState = (isHovered: boolean, text?: string) => {
    if (isHovered) {
      setCursorState(text ? 'view' : 'pointer');
      setCustomCursorText(text);
    } else {
      setCursorState('default');
      setCustomCursorText(undefined);
    }
  };

  const handleNavigate = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="relative min-h-screen bg-[#050505] text-white selection:bg-white selection:text-black overflow-x-hidden">
      {/* Custom Inertia Physics Cursor */}
      <CustomCursor cursorState={cursorState} customText={customCursorText} />

      {/* Procedural Film Grain & Cinematic Vignette Overlays */}
      <div className="grain-overlay" />
      <div className="vignette-overlay" />

      {/* Header & Telemetry Navigation */}
      <Navigation
        onHoverState={handleHoverState}
        activeSection={activeSection}
        onNavigate={handleNavigate}
      />

      {/* Main Experience Flow */}
      <main className="relative z-10">
        <Hero
          onHoverState={handleHoverState}
          onExploreClick={() => handleNavigate('work')}
          onOpenLab={() => {
            setLabOpenExp(experimentsData[0]);
            setIsLabModalOpen(true);
          }}
        />

        <WorkSection
          onHoverState={handleHoverState}
          onSelectProject={(project) => setSelectedProject(project)}
        />

        <ExperimentsSection
          onHoverState={handleHoverState}
        />

        <AboutSection
          onHoverState={handleHoverState}
        />

        <ServicesSection
          onHoverState={handleHoverState}
          onContactClick={() => setIsInquiryOpen(true)}
        />

        <Footer
          onHoverState={handleHoverState}
          onOpenInquiry={() => setIsInquiryOpen(true)}
        />
      </main>

      {/* Case Study Modal Drawer */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onHoverState={handleHoverState}
      />

      {/* Laboratory Quick Sandbox Modal */}
      {isLabModalOpen && (
        <LabModal
          experiment={labOpenExp}
          onClose={() => setIsLabModalOpen(false)}
          onHoverState={handleHoverState}
        />
      )}

      {/* Project Inquiry Modal */}
      <ProjectInquiryModal
        isOpen={isInquiryOpen}
        onClose={() => setIsInquiryOpen(false)}
        onHoverState={handleHoverState}
      />
    </div>
  );
}
export default App;
