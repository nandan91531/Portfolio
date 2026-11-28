import React, { useEffect, useRef, useState } from 'react';
import { Sparkles, Terminal, Code2 } from 'lucide-react';

export default function ScrollTextReveal() {
  const containerRef = useRef(null);
  const [scrollProgress, setScrollProgress] = useState(0);

  const words = [
    { text: "I", highlight: false },
    { text: "engineer", highlight: false },
    { text: "AI", highlight: "cyan" },
    { text: "systems", highlight: "cyan" },
    { text: "with", highlight: false },
    { text: "strict", highlight: false },
    { text: "object-oriented", highlight: "indigo" },
    { text: "principles:", highlight: "indigo" },
    { text: "clean", highlight: false },
    { text: "abstraction", highlight: false },
    { text: "layers,", highlight: false },
    { text: "immutable", highlight: "emerald" },
    { text: "data", highlight: "emerald" },
    { text: "models,", highlight: "emerald" },
    { text: "and", highlight: false },
    { text: "backends", highlight: false },
    { text: "that", highlight: false },
    { text: "do", highlight: false },
    { text: "not", highlight: false },
    { text: "fail", highlight: false },
    { text: "silently.", highlight: false },
    { text: "From", highlight: false },
    { text: "patching", highlight: false },
    { text: "critical", highlight: false },
    { text: "document", highlight: false },
    { text: "mutation", highlight: false },
    { text: "bugs", highlight: false },
    { text: "in", highlight: false },
    { text: "deepset", highlight: "cyan" },
    { text: "Haystack", highlight: "cyan" },
    { text: "(PR", highlight: "cyan" },
    { text: "#13755)", highlight: "cyan" },
    { text: "to", highlight: false },
    { text: "orchestrating", highlight: false },
    { text: "autonomous", highlight: "indigo" },
    { text: "LangGraph", highlight: "indigo" },
    { text: "multi-agent", highlight: "indigo" },
    { text: "workflows,", highlight: "indigo" },
    { text: "I", highlight: false },
    { text: "build", highlight: false },
    { text: "reproducible", highlight: "emerald" },
    { text: "RAG", highlight: "emerald" },
    { text: "pipelines,", highlight: "emerald" },
    { text: "hybrid", highlight: false },
    { text: "vector", highlight: false },
    { text: "search,", highlight: false },
    { text: "and", highlight: false },
    { text: "resilient", highlight: false },
    { text: "software", highlight: "amber" },
    { text: "ready", highlight: "amber" },
    { text: "for", highlight: "amber" },
    { text: "production.", highlight: "amber" },
  ];

  useEffect(() => {
    const handleScroll = () => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const windowHeight = window.innerHeight;
      const scrollableDistance = rect.height - windowHeight;

      if (scrollableDistance <= 0) return;

      // When rect.top is 0, progress = 0; when rect.bottom is windowHeight, progress = 1
      const current = -rect.top;
      const progress = Math.max(0, Math.min(1, current / scrollableDistance));
      setScrollProgress(progress);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const totalWords = words.length;

  return (
    <section ref={containerRef} className="relative h-[160vh] sm:h-[190vh] py-10">
      
      {/* Sticky Content Container */}
      <div className="sticky top-24 sm:top-32 w-full">
        <div className="rounded-3xl p-6 sm:p-10 md:p-12 bg-[#0c1122]/90 border border-slate-800/90 shadow-2xl backdrop-blur-xl relative overflow-hidden group">
          
          {/* Subtle Ambient Background Glow */}
          <div className="absolute -top-24 -left-24 w-80 h-80 bg-sky-500/10 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute -bottom-24 -right-24 w-80 h-80 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />

          {/* Section Indicator Badge */}
          <div className="flex items-center justify-between gap-4 mb-6 sm:mb-8 pb-4 border-b border-slate-800/80">
            <div className="flex items-center gap-2">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-sky-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-sky-500"></span>
              </span>
              <span className="text-xs font-mono font-bold tracking-widest text-sky-400 uppercase">
                Engineering Philosophy
              </span>
            </div>

            {/* Live Progress Percentage */}
            <div className="flex items-center gap-2 font-mono text-xs text-slate-400">
              <span className="hidden sm:inline text-slate-500">Scroll to Reveal</span>
              <span className="px-2 py-0.5 rounded bg-slate-900 border border-slate-800 text-sky-400 font-semibold">
                {Math.round(scrollProgress * 100)}%
              </span>
            </div>
          </div>

          {/* Dynamic Scroll-Revealed Text */}
          <div className="text-xl sm:text-2xl md:text-3xl lg:text-[2rem] font-extrabold font-display leading-relaxed tracking-normal select-none">
            {words.map((item, index) => {
              // Word start and end normalized thresholds
              const start = index / totalWords;
              const end = (index + 1) / totalWords;

              // Calculate individual word illumination
              let wordProgress = 0;
              if (scrollProgress >= end) {
                wordProgress = 1;
              } else if (scrollProgress <= start) {
                wordProgress = 0;
              } else {
                wordProgress = (scrollProgress - start) / (end - start);
              }

              // Color styles when revealed
              let highlightClass = 'text-white drop-shadow-[0_0_15px_rgba(255,255,255,0.4)]';
              if (item.highlight === 'cyan') {
                highlightClass = 'text-sky-400 font-black drop-shadow-[0_0_20px_rgba(56,189,248,0.7)]';
              } else if (item.highlight === 'indigo') {
                highlightClass = 'text-indigo-400 font-black drop-shadow-[0_0_20px_rgba(129,140,248,0.7)]';
              } else if (item.highlight === 'emerald') {
                highlightClass = 'text-emerald-400 font-black drop-shadow-[0_0_20px_rgba(52,211,153,0.7)]';
              } else if (item.highlight === 'amber') {
                highlightClass = 'text-amber-300 font-black drop-shadow-[0_0_20px_rgba(251,191,36,0.7)]';
              }

              return (
                <span
                  key={index}
                  className="inline-block mr-2 sm:mr-2.5 my-0.5 transition-all duration-150"
                  style={{
                    opacity: 0.15 + wordProgress * 0.85,
                    transform: `translateY(${(1 - wordProgress) * 4}px)`,
                  }}
                >
                  <span className={wordProgress > 0.5 ? highlightClass : 'text-slate-500 font-normal'}>
                    {item.text}
                  </span>
                </span>
              );
            })}
          </div>

          {/* Interactive Bottom Progress Indicator Bar */}
          <div className="mt-8 sm:mt-10 pt-4 border-t border-slate-800/80 flex items-center justify-between gap-4">
            <div className="w-full bg-slate-900 h-1.5 rounded-full overflow-hidden border border-slate-800/80">
              <div
                className="h-full bg-gradient-to-r from-sky-400 via-indigo-400 to-emerald-400 rounded-full transition-all duration-75 shadow-[0_0_12px_rgba(56,189,248,0.6)]"
                style={{ width: `${scrollProgress * 100}%` }}
              />
            </div>
            <span className="text-[11px] font-mono text-slate-500 shrink-0 hidden sm:inline">
              Deterministic Architecture
            </span>
          </div>

        </div>
      </div>

    </section>
  );
}
