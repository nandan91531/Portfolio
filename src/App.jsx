import React, { useState } from 'react';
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

  return (
    <div className="relative min-h-screen bg-[#06080e] text-zinc-100 font-sans selection:bg-sky-500 selection:text-black overflow-x-hidden">
      {/* 1. Atmospheric Ambient Background Layers */}
      
      {/* Ambient Top Glow Cone (Cyan & Indigo) */}
      <div className="fixed top-0 inset-x-0 h-[650px] pointer-events-none -z-10 bg-[radial-gradient(ellipse_80%_60%_at_50%_-20%,rgba(56,189,248,0.16),rgba(99,102,241,0.09),transparent)]" />
      
      {/* Ambient Bottom Glow Cone */}
      <div className="fixed bottom-0 inset-x-0 h-[450px] pointer-events-none -z-10 bg-[radial-gradient(ellipse_60%_50%_at_50%_120%,rgba(14,165,233,0.1),transparent)]" />

      {/* Subtle Cyber Grid with Radial Fade */}
      <div 
        className="fixed inset-0 pointer-events-none -z-10 bg-grid-cyber opacity-[0.4] [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_85%)]"
        aria-hidden="true"
      />

      {/* Subtle Matte Film Grain Texture Overlay */}
      <div 
        className="fixed inset-0 pointer-events-none -z-10 bg-noise opacity-60" 
        aria-hidden="true"
      />

      {/* 3D Interactive Three.js Constellation Canvas */}
      <ThreeCanvas />

      {/* Floating Island Navigation Dock */}
      <Navbar onOpenResume={() => setIsResumeOpen(true)} />

      {/* Main Foreground Container */}
      <main id="header" className="relative z-10 max-w-4xl mx-auto px-6 pt-6">
        <Header onOpenResume={() => setIsResumeOpen(true)} />
        <Experience />
        <Projects />
        <Skills />
        <Education />
        <Contact />

        {/* Minimalist Footer */}
        <footer className="py-12 text-xs text-zinc-500 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-zinc-800/60 font-mono">
          <div>
            © {new Date().getFullYear()} {personal.name}. Built with Pythonic precision.
          </div>
          <div className="flex items-center gap-4">
            <a href={personal.github} target="_blank" rel="noreferrer" className="hover:text-zinc-300 transition-colors">
              GitHub
            </a>
            <a href={personal.linkedin} target="_blank" rel="noreferrer" className="hover:text-zinc-300 transition-colors">
              LinkedIn
            </a>
            <a
              href="/Nandan_Sharma_Resume.pdf"
              download="Nandan_Sharma_Resume.pdf"
              className="hover:text-zinc-300 transition-colors"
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
