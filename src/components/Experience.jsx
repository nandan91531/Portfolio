import React from 'react';
import { Briefcase, GitPullRequest, ArrowUpRight, CheckCircle2, ShieldCheck, Terminal, Award, GitCommit } from 'lucide-react';
import { experience, openSource } from '../data/portfolioData';
import TiltCard from './TiltCard';

export default function Experience() {
  return (
    <section id="experience" className="py-14 border-b border-zinc-800/80 relative">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-2xl font-bold tracking-tight font-display text-white flex items-center gap-2.5">
            <span>Experience & Open Source</span>
            <span className="w-2 h-2 rounded-full bg-sky-400 animate-pulse"></span>
          </h2>
          <p className="text-zinc-400 text-xs sm:text-sm mt-1">
            Industry internship experience and high-impact open source contributions to global AI frameworks.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6">
        
        {/* Open Source Contribution Spotlight (deepset Haystack) */}
        {openSource && openSource.map((os, idx) => (
          <TiltCard
            key={idx}
            className="rounded-2xl p-6 sm:p-7 bg-[#0e1322] border border-slate-800 hover:border-slate-700 transition-all shadow-xl relative overflow-hidden group"
          >
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-3">
              <div className="flex flex-wrap items-center gap-2.5">
                <div className="p-2 rounded-lg bg-indigo-500/10 border border-indigo-500/30 text-indigo-400">
                  <GitPullRequest className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-lg sm:text-xl font-bold text-white flex items-center gap-2">
                    <span>{os.project}</span>
                    <span className="text-xs font-mono font-normal text-slate-300">/ {os.role}</span>
                  </h3>
                </div>
                <a
                  href={os.prUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="px-2.5 py-1 rounded-full bg-emerald-500/15 text-emerald-300 font-mono text-[11px] font-semibold border border-emerald-500/40 inline-flex items-center gap-1.5 hover:bg-emerald-500/25 transition-colors"
                >
                  <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                  <span>{os.badge}</span>
                  <ArrowUpRight className="w-3 h-3" />
                </a>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-slate-200 mb-4 font-normal leading-relaxed">
              {os.summary}
            </p>

            {/* Code Diff Preview */}
            <div className="mb-4 rounded-xl bg-[#070a12] border border-slate-800 p-3.5 font-mono text-xs overflow-x-auto text-slate-200">
              <div className="flex items-center justify-between pb-2 mb-2 border-b border-slate-800/80 text-[11px] text-slate-400">
                <span className="flex items-center gap-1.5 text-slate-300">
                  <GitCommit className="w-3 h-3 text-indigo-400" />
                  haystack/document_stores/in_memory/document_store.py
                </span>
                <span className="text-emerald-400 font-semibold">+421 passed, 8 skipped</span>
              </div>
              <div className="space-y-0.5 text-[11px] leading-relaxed">
                <div className="text-red-400 bg-red-950/25 px-2 py-0.5 rounded font-mono">
                  - doc.meta.update(meta)  # Bug: unintended shared mutation
                </div>
                <div className="text-emerald-400 bg-emerald-950/25 px-2 py-0.5 rounded font-mono font-semibold">
                  + updated_doc = dataclasses.replace(doc, meta={'{'}**doc.meta, **meta{'}'})
                </div>
                <div className="text-emerald-400 bg-emerald-950/25 px-2 py-0.5 rounded font-mono font-semibold">
                  + self._storage[doc_id] = updated_doc  # Enforces document isolation
                </div>
              </div>
            </div>

            <ul className="space-y-2 text-xs sm:text-sm text-slate-200 list-disc pl-4 leading-relaxed font-normal">
              {os.points.map((pt, pIdx) => (
                <li key={pIdx}>{pt}</li>
              ))}
            </ul>

            <div className="mt-5 pt-4 border-t border-slate-800/80 flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap gap-1.5">
                {os.tech.map((t, tIdx) => (
                  <span
                    key={tIdx}
                    className="px-2.5 py-0.5 rounded-md bg-[#070a12] text-slate-200 font-mono text-[11px] border border-slate-800 font-medium"
                  >
                    {t}
                  </span>
                ))}
              </div>

              <a
                href={os.prUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-indigo-500/10 hover:bg-indigo-500/20 text-indigo-300 text-xs font-semibold border border-indigo-500/30 transition-all hover:scale-105"
              >
                <span>View Merged PR on GitHub</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </TiltCard>
        ))}

        {/* Industry Experience Card (Bluestock Fintech) */}
        {experience && experience.map((exp, idx) => (
          <TiltCard
            key={idx}
            className="rounded-2xl p-6 sm:p-7 bg-[#0e1322] border border-slate-800 hover:border-slate-700 transition-all shadow-xl"
          >
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-3">
              <div className="flex flex-wrap items-center gap-2.5">
                <div className="p-2 rounded-lg bg-sky-500/10 border border-sky-500/30 text-sky-400">
                  <Briefcase className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-lg sm:text-xl font-bold text-white flex items-center gap-2">
                    <span>{exp.company}</span>
                    <span className="text-xs font-mono font-normal text-slate-300">/ {exp.role}</span>
                  </h3>
                </div>
                <span className="px-2 py-0.5 rounded-full bg-sky-500/10 text-sky-300 font-mono text-[10px] font-semibold border border-sky-500/30">
                  {exp.badge}
                </span>
              </div>
              <div className="flex items-center gap-2 text-xs font-mono text-slate-300">
                <span>{exp.location}</span>
                <span>•</span>
                <span className="text-slate-100 font-semibold">{exp.period}</span>
              </div>
            </div>

            <ul className="mt-3 space-y-2 text-xs sm:text-sm text-slate-200 list-disc pl-4 leading-relaxed font-normal">
              {exp.points.map((pt, pIdx) => (
                <li key={pIdx}>{pt}</li>
              ))}
            </ul>
          </TiltCard>
        ))}

      </div>
    </section>
  );
}
