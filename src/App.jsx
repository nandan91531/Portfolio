import React, { useState, useEffect } from 'react';
import ThreeCanvas from './components/ThreeCanvas';
import Navbar from './components/Navbar';
import Header from './components/Header';
import ScrollTextReveal from './components/ScrollTextReveal';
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
    <div className="relative min-h-screen bg-[#070b18] text-slate-100 font-sans selection:bg-sky-500 selection:text-black overflow-x-hidden">
      
      {/* 1. Visible High-Tech Cyber Grid (Layered at z-0) */}
      <div 
        className="fixed inset-0 pointer-events-none z-0 bg-[linear-gradient(to_right,rgba(56,189,248,0.07)_1px,transparent_1px),linear-gradient(to_bottom,rgba(56,189,248,0.07)_1px,transparent_1px)] bg-[size:44px_44px] [mask-image:radial-gradient(ellipse_80%_65%_at_50%_0%,#000_75%,transparent_100%)]" 
        aria-hidden="true" 
      />

      {/* 2. Interactive Spotlight Follower (Vibrant cursor glow lighting up the grid) */}
      <div 
        className="fixed inset-0 pointer-events-none z-0 transition-opacity duration-200"
        style={{
          background: `radial-gradient(600px circle at ${mousePos.x}px ${mousePos.y}px, rgba(56, 189, 248, 0.15), rgba(129, 140, 248, 0.08), transparent 75%)`,
        }}
        aria-hidden="true"
      />

      {/* 3. Luminous Atmospheric Aurora Beams across the top */}
      <div 
        className="fixed top-0 inset-x-0 h-[520px] pointer-events-none z-0 bg-[radial-gradient(ellipse_95%_75%_at_50%_-20%,rgba(56,189,248,0.24),rgba(99,102,241,0.18),rgba(168,85,247,0.12),transparent_80%)] animate-pulse-subtle" 
        aria-hidden="true" 
      />

      {/* Glowing Ambient Corner Orbs with Organic Float */}
      <div 
        className="fixed -top-10 -left-20 w-[550px] h-[550px] pointer-events-none z-0 bg-sky-500/15 rounded-full blur-[140px] animate-float-slow" 
        aria-hidden="true" 
      />
      <div 
        className="fixed top-20 -right-20 w-[550px] h-[550px] pointer-events-none z-0 bg-indigo-500/15 rounded-full blur-[150px] animate-float-reverse" 
        aria-hidden="true" 
      />
      <div 
        className="fixed top-[45%] -left-32 w-[500px] h-[500px] pointer-events-none z-0 bg-purple-500/10 rounded-full blur-[140px] animate-pulse-subtle" 
        aria-hidden="true" 
      />
      <div 
        className="fixed bottom-0 inset-x-0 h-[400px] pointer-events-none z-0 bg-[radial-gradient(ellipse_at_bottom,rgba(14,165,233,0.1),transparent_70%)] animate-pulse-subtle" 
        aria-hidden="true" 
      />

      {/* 4. High-Tech 3D Neural Constellation Graph & Starfield (Layered at z-0) */}
      <ThreeCanvas />

      {/* Floating Island Navigation Dock */}
      <Navbar onOpenResume={() => setIsResumeOpen(true)} />

      {/* Main Foreground Container (Elevated at z-10) */}
      <main id="header" className="relative z-10 max-w-4xl mx-auto px-5 sm:px-8 pt-8">
        <Header onOpenResume={() => setIsResumeOpen(true)} />
        <ScrollTextReveal />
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
