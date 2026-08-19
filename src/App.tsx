import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Skills } from './components/Skills';
import { Projects } from './components/Projects';
import { Experience } from './components/Experience';
import { Certifications } from './components/Certifications';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { AtsResumeModal } from './components/AtsResumeModal';
import { RecruiterMatch } from './components/RecruiterMatch';
import { DeploymentGuideModal } from './components/DeploymentGuideModal';
import { ArrowUp, Sparkles, FileText } from 'lucide-react';

export default function App() {
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    if (typeof window !== 'undefined') {
      const stored = localStorage.getItem('portfolio_theme');
      if (stored) return stored === 'dark';
      return window.matchMedia('(prefers-color-scheme: dark)').matches;
    }
    return false;
  });

  const [isAtsResumeOpen, setIsAtsResumeOpen] = useState<boolean>(false);
  const [isRecruiterMatchOpen, setIsRecruiterMatchOpen] = useState<boolean>(false);
  const [isDeploymentGuideOpen, setIsDeploymentGuideOpen] = useState<boolean>(false);
  const [showScrollTop, setShowScrollTop] = useState<boolean>(false);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('portfolio_theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('portfolio_theme', 'light');
    }
  }, [darkMode]);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 400);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavigateToContact = () => {
    const el = document.getElementById('contact');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 selection:bg-teal-500 selection:text-white transition-colors duration-200">
      
      {/* Sticky Header */}
      <Navbar
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        onOpenAtsResume={() => setIsAtsResumeOpen(true)}
        onOpenRecruiterMatch={() => setIsRecruiterMatchOpen(true)}
      />

      {/* Main Single Page Sections */}
      <main>
        <Hero
          onOpenAtsResume={() => setIsAtsResumeOpen(true)}
          onOpenRecruiterMatch={() => setIsRecruiterMatchOpen(true)}
          onOpenDeploymentGuide={() => setIsDeploymentGuideOpen(true)}
        />

        <About />

        <Skills />

        <Projects />

        <Experience />

        <Certifications />

        <Contact />
      </main>

      {/* Footer */}
      <Footer
        onOpenAtsResume={() => setIsAtsResumeOpen(true)}
        onOpenDeploymentGuide={() => setIsDeploymentGuideOpen(true)}
      />

      {/* Floating Action Buttons */}
      <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end gap-2.5 no-print">
        {/* Floating ATS Resume Quick Trigger */}
        <button
          onClick={() => setIsAtsResumeOpen(true)}
          className="px-3 py-2 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-xs font-semibold shadow-lg hover:shadow-xl transition-all flex items-center gap-1.5 group"
          title="Open ATS Resume Modal"
        >
          <FileText className="w-4 h-4 group-hover:scale-110 transition-transform" />
          <span className="hidden sm:inline">ATS Resume</span>
        </button>

        {/* Scroll To Top Button */}
        {showScrollTop && (
          <button
            onClick={scrollToTop}
            aria-label="Scroll to top"
            className="p-2.5 rounded-xl bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 shadow-md hover:bg-slate-100 dark:hover:bg-slate-700 transition-all"
          >
            <ArrowUp className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* Modals */}
      <AtsResumeModal
        isOpen={isAtsResumeOpen}
        onClose={() => setIsAtsResumeOpen(false)}
      />

      <RecruiterMatch
        isOpen={isRecruiterMatchOpen}
        onClose={() => setIsRecruiterMatchOpen(false)}
        onNavigateToContact={handleNavigateToContact}
      />

      <DeploymentGuideModal
        isOpen={isDeploymentGuideOpen}
        onClose={() => setIsDeploymentGuideOpen(false)}
      />

    </div>
  );
}
