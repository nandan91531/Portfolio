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
            className={`p-5 rounded-2xl bg-zinc-900/50 border border-zinc-800/90 hover:border-zinc-700/90 transition-all shadow-xl backdrop-blur-md ${
              idx === 0 ? 'md:col-span-2' : ''
            }`}
          >
            <div className="flex items-center gap-2 mb-3.5 pb-2.5 border-b border-zinc-800/70">
              <div className="p-1.5 rounded-lg bg-zinc-950 border border-zinc-800">
                {getCategoryIcon(category)}
              </div>
              <h3 className="text-xs font-mono font-semibold uppercase tracking-wider text-zinc-300">
                {category}
              </h3>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {items.map((item, iIdx) => (
                <span
                  key={iIdx}
                  className="px-2.5 py-1 rounded-lg bg-zinc-950/80 text-zinc-200 text-xs font-mono border border-zinc-800/80 hover:border-sky-500/50 hover:text-white transition-all hover:scale-105"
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
