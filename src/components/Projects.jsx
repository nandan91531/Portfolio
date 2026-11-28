import React from 'react';
import { ArrowUpRight, Github, ExternalLink, Globe } from 'lucide-react';
import { projects } from '../data/portfolioData';
import TiltCard from './TiltCard';

export default function Projects() {
  return (
    <section id="projects" className="py-14 border-b border-zinc-800/80 relative">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-2xl font-bold tracking-tight font-display text-white">
            Production & AI Systems
          </h2>
          <p className="text-zinc-400 text-xs sm:text-sm mt-1">
            Real-world systems built with Multi-Agent LangGraph architectures, Model Context Protocol (MCP), RAG, and scalable backends.
          </p>
        </div>
        <span className="text-xs text-zinc-500 font-mono hidden sm:inline">
          {projects.length} Applications
        </span>
      </div>

      <div className="space-y-8">
        {projects.map((proj, idx) => (
          <TiltCard
            key={idx}
            className="rounded-2xl p-6 sm:p-7 bg-[#0e1322] border border-slate-800 hover:border-slate-700 transition-all shadow-xl"
          >
            {/* Title & Timeline */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 mb-2">
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="text-lg sm:text-xl font-bold text-white">
                  {proj.title}
                </h3>
                <span className="text-slate-600 text-sm hidden sm:inline">/</span>
                <span className="text-sky-400 font-mono text-xs sm:text-sm font-semibold">{proj.subtitle}</span>
                {proj.liveDemo && (
                  <span className="px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-300 text-[10px] font-mono border border-emerald-500/30 flex items-center gap-1 font-semibold">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                    Live on Render
                  </span>
                )}
              </div>
              <span className="text-xs font-mono text-slate-400 shrink-0 font-medium">
                {proj.period}
              </span>
            </div>

            {/* Bullets */}
            <ul className="mt-4 space-y-2.5 text-xs sm:text-sm text-slate-200 list-disc pl-4 leading-relaxed font-normal">
              {proj.points.map((pt, pIdx) => (
                <li key={pIdx}>{pt}</li>
              ))}
            </ul>

            {/* Tech Tags & Action Links */}
            <div className="mt-6 pt-4 border-t border-slate-800/80 flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap gap-1.5">
                {proj.tech.map((t, tIdx) => (
                  <span
                    key={tIdx}
                    className="px-2.5 py-1 rounded-md bg-[#070a12] text-slate-200 font-mono text-[11px] border border-slate-800 font-medium"
                  >
                    {t}
                  </span>
                ))}
              </div>

              <div className="flex items-center gap-2">
                {proj.liveDemo && (
                  <a
                    href={proj.liveDemo}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-500/15 hover:bg-emerald-500/25 text-emerald-300 text-xs font-semibold border border-emerald-500/30 transition-all hover:scale-105"
                  >
                    <span className="relative flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                    </span>
                    <span>Live Demo</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                )}

                <a
                  href={proj.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-xs font-medium text-slate-200 hover:text-white border border-slate-700/80 transition-colors"
                >
                  <Github className="w-3.5 h-3.5" />
                  <span>Source Code</span>
                  <ArrowUpRight className="w-3 h-3 text-slate-400" />
                </a>
              </div>
            </div>
          </TiltCard>
        ))}
      </div>
    </section>
  );
}
