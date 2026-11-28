import React from 'react';
import { Terminal, Bot, Database, Server, Wrench, Layers } from 'lucide-react';
import { skills } from '../data/portfolioData';
import TiltCard from './TiltCard';

export default function Skills() {
  const getCategoryIcon = (category) => {
    switch (category) {
      case 'Languages & Core CS': return <Terminal className="w-4 h-4 text-sky-400" />;
      case 'Agentic AI & LLMs': return <Bot className="w-4 h-4 text-purple-400" />;
      case 'RAG & Vector Search': return <Database className="w-4 h-4 text-indigo-400" />;
      case 'Backend & Data Validation': return <Server className="w-4 h-4 text-emerald-400" />;
      case 'ML, Testing & DevOps': return <Wrench className="w-4 h-4 text-amber-400" />;
      default: return <Layers className="w-4 h-4 text-sky-400" />;
    }
  };

  return (
    <section id="skills" className="py-14 border-b border-zinc-800/80 relative">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-2xl font-bold tracking-tight font-display text-white">
            Technical Stack & Tooling
          </h2>
          <p className="text-zinc-400 text-xs sm:text-sm mt-1">
            Core programming languages, AI agent architectures, vector retrieval pipelines, and backend engineering.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {Object.entries(skills).map(([category, items], idx) => (
          <TiltCard
            key={idx}
            className={`p-5 rounded-2xl bg-[#0e1322] border border-slate-800 hover:border-sky-500/40 hover:shadow-[0_8px_30px_rgba(56,189,248,0.1)] transition-all shadow-xl ${
              idx === 0 ? 'md:col-span-2' : ''
            }`}
          >
            <div className="flex items-center gap-2.5 mb-3.5 pb-2.5 border-b border-slate-800">
              <div className="p-1.5 rounded-lg bg-[#070a12] border border-slate-800">
                {getCategoryIcon(category)}
              </div>
              <h3 className="text-xs font-mono font-semibold uppercase tracking-wider text-slate-200">
                {category}
              </h3>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {items.map((item, iIdx) => (
                <span
                  key={iIdx}
                  className="px-2.5 py-1 rounded-lg bg-[#070a12] text-slate-200 text-xs font-mono border border-slate-800 hover:border-sky-500/50 hover:text-white transition-all font-medium"
                >
                  {item}
                </span>
              ))}
            </div>
          </TiltCard>
        ))}
      </div>
    </section>
  );
}
