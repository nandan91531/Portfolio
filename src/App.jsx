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
    <div className="relative min-h-screen bg-[#070a12] text-slate-100 font-sans selection:bg-sky-500 selection:text-black overflow-x-hidden">
      {/* 1. Calm, Elegant Ambient Lighting (Zero Grain, Zero Noise) */}
      
      {/* Soft Sky Blue Glow on Top Left */}
      <div 
        className="fixed top-0 left-0 w-[600px] h-[500px] pointer-events-none -z-10 bg-[radial-gradient(ellipse_at_top_left,rgba(56,189,248,0.08),transparent_70%)]" 
        aria-hidden="true"
      />
      
      {/* Soft Indigo Glow on Top Right */}
      <div 
        className="fixed top-0 right-0 w-[600px] h-[500px] pointer-events-none -z-10 bg-[radial-gradient(ellipse_at_top_right,rgba(99,102,241,0.07),transparent_70%)]" 
        aria-hidden="true"
      />

      {/* Gentle Bottom Ambient Fill */}
      <div 
        className="fixed bottom-0 inset-x-0 h-[400px] pointer-events-none -z-10 bg-[radial-gradient(ellipse_at_bottom,rgba(14,165,233,0.05),transparent_70%)]" 
        aria-hidden="true"
      />

      {/* 3D Soft Ambient Dust Field (Calm, Off-Center) */}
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
