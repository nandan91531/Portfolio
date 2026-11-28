import React, { useState, useEffect } from 'react';
import { Download } from 'lucide-react';
import { personal } from '../data/portfolioData';

export default function Navbar({ onOpenResume }) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className="fixed top-4 inset-x-0 z-50 flex justify-center px-4 pointer-events-none">
      <div
        className={`pointer-events-auto px-4 py-2 rounded-full transition-all duration-300 flex items-center gap-3 sm:gap-6 border shadow-2xl backdrop-blur-xl ${
          scrolled
            ? 'bg-zinc-950/85 border-zinc-700/80 shadow-black/80'
            : 'bg-zinc-900/60 border-zinc-800/80 shadow-black/40'
        }`}
      >
        {/* Brand Monogram */}
        <a href="#header" className="flex items-center gap-2 group">
          <div className="w-6 h-6 rounded-md bg-sky-500/10 border border-sky-500/30 text-sky-400 font-mono font-bold text-xs flex items-center justify-center group-hover:scale-105 transition-transform">
            N
          </div>
          <span className="font-mono text-xs font-semibold text-zinc-200 hidden sm:inline group-hover:text-white transition-colors">
            nandan.sharma
          </span>
        </a>

        {/* Section Jump Links */}
        <div className="hidden md:flex items-center gap-4 text-xs font-medium text-zinc-400 font-mono">
          <a href="#experience" className="hover:text-zinc-100 transition-colors">Experience</a>
          <a href="#projects" className="hover:text-zinc-100 transition-colors">Projects</a>
          <a href="#skills" className="hover:text-zinc-100 transition-colors">Skills</a>
          <a href="#education" className="hover:text-zinc-100 transition-colors">Education</a>
          <a href="#contact" className="hover:text-zinc-100 transition-colors">Contact</a>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2">
          <a
            href="/Nandan_Sharma_Resume.pdf"
            download="Nandan_Sharma_Resume.pdf"
            className="px-3 py-1 rounded-full bg-zinc-100 hover:bg-white text-zinc-950 font-bold text-[11px] flex items-center gap-1.5 transition-all hover:scale-105 shadow-sm"
          >
            <Download className="w-3 h-3" />
            <span>Resume</span>
          </a>
        </div>
      </div>
    </nav>
  );
}
