import React, { useState, useEffect, lazy, Suspense } from 'react';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { HeroCell } from './components/bento/HeroCell';
import { AlgorithmicCell } from './components/bento/AlgorithmicCell';
import { TelemetryCell } from './components/bento/TelemetryCell';
import { MoodifyCaseStudyCell } from './components/bento/MoodifyCaseStudyCell';
import { ArchitectureViewerCell } from './components/bento/ArchitectureViewerCell';
import { InstaScaledCaseStudyCell } from './components/bento/InstaScaledCaseStudyCell';
import { TerminalCommandCell } from './components/bento/TerminalCommandCell';
import { ProjectsShowcaseCell } from './components/bento/ProjectsShowcaseCell';
import { ExperienceCell } from './components/bento/ExperienceCell';
import { ContactDockCell } from './components/bento/ContactDockCell';
import { MobileBottomDock } from './components/MobileBottomDock';

const CommandPalette = lazy(() =>
  import('./components/CommandPalette').then((m) => ({ default: m.CommandPalette }))
);
const ResumeModal = lazy(() =>
  import('./components/ResumeModal').then((m) => ({ default: m.ResumeModal }))
);

export const App: React.FC = () => {
  const [isCommandPaletteOpen, setIsCommandPaletteOpen] = useState(false);
  const [isResumeOpen, setIsResumeOpen] = useState(false);

  // Global Cmd+K / Ctrl+K keyboard shortcut listener
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsCommandPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleOpenContact = () => {
    const contactCell = document.getElementById('contact-cell');
    if (contactCell) {
      contactCell.scrollIntoView({ behavior: 'smooth', block: 'center' });
      contactCell.classList.add('ring-2', 'ring-emerald-500');
      setTimeout(() => contactCell.classList.remove('ring-2', 'ring-emerald-500'), 1500);
    }
  };

  const handleOpenTerminal = () => {
    const termCell = document.getElementById('terminal-cell');
    if (termCell) {
      termCell.scrollIntoView({ behavior: 'smooth', block: 'center' });
      termCell.classList.add('ring-2', 'ring-indigo-500');
      setTimeout(() => termCell.classList.remove('ring-2', 'ring-indigo-500'), 1500);
    }
  };

  return (
    <div className="relative min-h-screen bg-[#090A0F] text-zinc-100 antialiased selection:bg-indigo-500/30 selection:text-indigo-200 flex flex-col font-sans">
      {/* Keyboard Accessibility Skip Link */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:rounded-xl focus:bg-indigo-600 focus:text-white focus:font-mono focus:text-xs focus:shadow-xl"
      >
        Skip to main content
      </a>

      {/* Subtle ambient lighting gradients */}
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
        <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[900px] h-[550px] bg-indigo-600/10 rounded-full blur-[140px] opacity-70" />
        <div className="absolute top-[45%] -left-40 w-[600px] h-[500px] bg-emerald-600/5 rounded-full blur-[160px] opacity-50" />
        <div className="absolute bottom-10 -right-40 w-[650px] h-[550px] bg-indigo-600/10 rounded-full blur-[160px] opacity-60" />
      </div>

      {/* Decorative background dot matrix */}
      <div className="pointer-events-none fixed inset-0 z-0 bg-dots-pattern opacity-30" />

      {/* Top Navigation */}
      <Header
        onOpenCommandPalette={() => setIsCommandPaletteOpen(true)}
        onOpenResume={() => setIsResumeOpen(true)}
        onOpenContact={handleOpenContact}
      />

      {/* Main Bento Grid Canvas */}
      <main id="main-content" className="relative z-10 flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        {/* 12-Column Responsive Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-4 md:gap-5 auto-rows-auto">
          {/* Cell 1: Hero Identity Cell (Col 8, Row 2) */}
          <HeroCell
            onOpenResume={() => setIsResumeOpen(true)}
            onOpenContact={handleOpenContact}
            onOpenTerminal={handleOpenTerminal}
          />

          {/* Cell 2: Algorithmic & Problem-Solving Cell (Col 4, Row 1) */}
          <AlgorithmicCell />

          {/* Cell 3: System Telemetry / Production Metrics Cell (Col 4, Row 1) */}
          <TelemetryCell />

          {/* Cell 4: Primary Case Study — "Moodify" Real-Time AI Audio Engine (Col 7, Row 2) */}
          <MoodifyCaseStudyCell />

          {/* Cell 5: Interactive System Architecture Viewer (Col 5, Row 2) */}
          <ArchitectureViewerCell />

          {/* Cell 6: Secondary Case Study — "Insta-Like Scaled Social Platform" (Col 6, Row 1) */}
          <InstaScaledCaseStudyCell />

          {/* Cell 7: Interactive Terminal & Command Palette Trigger (Col 6, Row 1) */}
          <TerminalCommandCell
            onOpenCommandPalette={() => setIsCommandPaletteOpen(true)}
            onOpenResume={() => setIsResumeOpen(true)}
            onOpenContact={handleOpenContact}
          />

          {/* Cell 8: Flagship Distributed Systems, GenAI & Full-Stack Projects Showcase (Col 12) */}
          <ProjectsShowcaseCell />

          {/* Cell 9: Experience & Engineering Highlights (Col 8, Row 1) */}
          <ExperienceCell />

          {/* Cell 10: Contact Dock & Cryptographic Hash (Col 4, Row 1) */}
          <ContactDockCell />
        </div>
      </main>

      {/* Engineering Footer */}
      <Footer />

      {/* Mobile Bottom Thumb-Zone Navigation */}
      <MobileBottomDock
        onOpenCommandPalette={() => setIsCommandPaletteOpen(true)}
        onOpenResume={() => setIsResumeOpen(true)}
        onOpenContact={handleOpenContact}
      />

      {/* Deferred Overlay Modals */}
      <Suspense fallback={null}>
        {isCommandPaletteOpen && (
          <CommandPalette
            isOpen={isCommandPaletteOpen}
            onClose={() => setIsCommandPaletteOpen(false)}
            onOpenResume={() => setIsResumeOpen(true)}
            onOpenContact={handleOpenContact}
          />
        )}
        {isResumeOpen && (
          <ResumeModal
            isOpen={isResumeOpen}
            onClose={() => setIsResumeOpen(false)}
          />
        )}
      </Suspense>
    </div>
  );
};

export default App;
