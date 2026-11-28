import React, { useState, useEffect } from 'react';
import ThreeCanvas from './components/ThreeCanvas';
import Navbar from './components/Navbar';
import Header from './components/Header';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Education from './components/Education';
import Contact from './components/Contact';
import ResumeModal from './components/ResumeModal';
import { personal } from './data/portfolioData';

export default function App() {
  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const [mousePos, setMousePos] = useState({ x: -1000, y: -1000 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div className="relative min-h-screen bg-[#060813] text-slate-100 font-sans selection:bg-sky-500 selection:text-black overflow-x-hidden">
      {/* 1. Subtle Engineering Blueprint Grid */}
      <div 
        className="fixed inset-0 pointer-events-none -z-20 bg-[linear-gradient(to_right,rgba(255,255,255,0.025)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.025)_1px,transparent_1px)] bg-[size:3.5rem_3.5rem] [mask-image:radial-gradient(ellipse_80%_60%_at_50%_0%,#000_65%,transparent_100%)]" 
        aria-hidden="true" 
      />

      {/* 2. Interactive Cursor Spotlight Follower */}
      <div 
        className="fixed inset-0 pointer-events-none -z-15 transition-opacity duration-300"
        style={{
          background: `radial-gradient(650px circle at ${mousePos.x}px ${mousePos.y}px, rgba(56, 189, 248, 0.07), transparent 80%)`,
        }}
        aria-hidden="true"
      />

      {/* 3. Luminous Top Atmospheric Aurora */}
      <div 
        className="fixed top-0 inset-x-0 h-[500px] pointer-events-none -z-15 bg-[radial-gradient(ellipse_85%_65%_at_50%_-15%,rgba(56,189,248,0.18),rgba(99,102,241,0.12),rgba(147,51,234,0.05),transparent_80%)]" 
        aria-hidden="true" 
      />

      {/* Ambient Side Accent Orbs */}
      <div 
        className="fixed top-12 -left-28 w-[450px] h-[450px] pointer-events-none -z-15 bg-sky-500/10 rounded-full blur-[130px]" 
        aria-hidden="true" 
      />
      <div 
        className="fixed top-24 -right-28 w-[450px] h-[450px] pointer-events-none -z-15 bg-indigo-500/10 rounded-full blur-[140px]" 
        aria-hidden="true" 
      />
      <div 
        className="fixed bottom-0 inset-x-0 h-[380px] pointer-events-none -z-15 bg-[radial-gradient(ellipse_at_bottom,rgba(14,165,233,0.06),transparent_70%)]" 
        aria-hidden="true" 
      />

      {/* 4. High-Tech 3D Neural Constellation Graph */}
      <ThreeCanvas />

      {/* Floating Island Navigation Dock */}
      <Navbar onOpenResume={() => setIsResumeOpen(true)} />

      {/* Main Foreground Container */}
      <main id="header" className="relative z-10 max-w-4xl mx-auto px-5 sm:px-8 pt-8">
        <Header onOpenResume={() => setIsResumeOpen(true)} />
        <Experience />
        <Projects />
        <Skills />
        <Education />
        <Contact />

        {/* Minimalist Footer */}
        <footer className="py-12 text-xs text-slate-500 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-slate-800/80 font-mono">
          <div>
            © {new Date().getFullYear()} {personal.name}. Built with Pythonic precision.
          </div>
          <div className="flex items-center gap-4">
            <a href={personal.github} target="_blank" rel="noreferrer" className="hover:text-slate-300 transition-colors">
              GitHub
            </a>
            <a href={personal.linkedin} target="_blank" rel="noreferrer" className="hover:text-slate-300 transition-colors">
              LinkedIn
            </a>
            <a
              href="/Nandan_Sharma_Resume.pdf"
              download="Nandan_Sharma_Resume.pdf"
              className="hover:text-slate-300 transition-colors"
            >
              Resume (PDF)
            </a>
          </div>
        </footer>
      </main>

      {/* Verified Resume Modal */}
      <ResumeModal
        isOpen={isResumeOpen}
        onClose={() => setIsResumeOpen(false)}
      />
    </div>
  );
}
