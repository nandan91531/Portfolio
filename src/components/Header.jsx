import React, { useState } from 'react';
import { Github, Linkedin, Mail, ArrowUpRight, Copy, Check, FileText, MapPin, Sparkles, Code2, Bot, Layers, Download, Terminal, CheckCircle2, Cpu } from 'lucide-react';
import { personal, stats } from '../data/portfolioData';
import nandanPhoto from '../assets/nandan.jpg';
import TiltCard from './TiltCard';

export default function Header({ onOpenResume }) {
  const [copied, setCopied] = useState(false);
  const [activeTab, setActiveTab] = useState('engineer.py');

  const copyEmail = () => {
    navigator.clipboard.writeText(personal.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <header className="pt-24 pb-14 border-b border-zinc-800/80 relative">
      
      {/* Top Hero Grid: Bio on left, 3D photo on right */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center mb-10">
        
        {/* Left Column: Personal Brand */}
        <div className="lg:col-span-7 flex flex-col items-start text-left">
          
          {/* Status Badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-zinc-900/90 border border-zinc-700/80 text-zinc-300 text-xs font-mono mb-5 backdrop-blur-md shadow-sm">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            <span>Open to AI & Software Engineering Roles</span>
          </div>

          {/* Name & Headline */}
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight font-display text-white mb-2">
            {personal.name}
          </h1>
          <p className="text-base sm:text-lg font-medium text-zinc-300 mb-4 flex flex-wrap items-center gap-2">
            <span className="text-sky-400 font-semibold">{personal.title}</span>
            <span className="text-zinc-600">/</span>
            <span className="text-zinc-400">{personal.subtitle}</span>
          </p>

          <div className="flex flex-wrap items-center gap-3.5 text-xs font-mono text-zinc-400 mb-6">
            <span className="flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-zinc-500" />
              {personal.location}
            </span>
            <span>•</span>
            <span className="inline-flex items-center gap-1.5 text-zinc-200 font-medium">
              <img src="/bit-logo.png" alt="BIT Bangalore" className="w-4 h-4 object-contain rounded-full bg-white p-[1px]" />
              {personal.college} (CGPA {personal.cgpa})
            </span>
          </div>

          <p className="text-zinc-300 text-sm leading-relaxed mb-6 max-w-xl">
            {personal.summary}
          </p>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center gap-2.5 w-full sm:w-auto">
            <a
              href="/Nandan_Sharma_Resume.pdf"
              download="Nandan_Sharma_Resume.pdf"
              className="px-5 py-2.5 rounded-lg bg-zinc-100 hover:bg-white text-zinc-950 font-bold text-xs flex items-center gap-2 transition-all shadow-md shadow-white/5 hover:scale-105"
            >
              <Download className="w-4 h-4" />
              <span>Download Resume</span>
            </a>

            <button
              onClick={onOpenResume}
              className="px-4 py-2.5 rounded-lg bg-zinc-900/90 hover:bg-zinc-800 text-zinc-300 hover:text-white text-xs font-medium border border-zinc-700/80 transition-colors flex items-center gap-1.5"
            >
              <FileText className="w-3.5 h-3.5 text-zinc-400" />
              <span>Preview</span>
            </button>

            <button
              onClick={copyEmail}
              className="px-4 py-2.5 rounded-lg bg-zinc-900/90 hover:bg-zinc-800 text-zinc-200 text-xs font-mono border border-zinc-700/80 transition-colors flex items-center gap-2"
              title="Copy Email"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-400" />
                  <span className="text-emerald-400">Copied!</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5 text-zinc-400" />
                  <span>{personal.email}</span>
                </>
              )}
            </button>

            <div className="flex items-center gap-1.5">
              <a
                href={personal.github}
                target="_blank"
                rel="noreferrer"
                className="p-2.5 rounded-lg bg-zinc-900/90 hover:bg-zinc-800 text-zinc-300 hover:text-white border border-zinc-700/80 transition-colors"
                title="GitHub"
              >
                <Github className="w-4 h-4" />
              </a>
              <a
                href={personal.linkedin}
                target="_blank"
                rel="noreferrer"
                className="p-2.5 rounded-lg bg-zinc-900/90 hover:bg-zinc-800 text-zinc-300 hover:text-sky-400 border border-zinc-700/80 transition-colors"
                title="LinkedIn"
              >
                <Linkedin className="w-4 h-4" />
              </a>
            </div>
          </div>

        </div>

        {/* Right Column: 3D Floating Photo with Orbital Depth Rings */}
        <div className="lg:col-span-5 flex justify-center">
          <TiltCard className="p-2 rounded-full">
            <div className="relative w-64 h-64 sm:w-72 sm:h-72 flex items-center justify-center">
              
              {/* Outer 3D Orbital Dashed Rings */}
              <div className="absolute inset-0 rounded-full border border-dashed border-sky-500/30 animate-[spin_30s_linear_infinite]" />
              <div className="absolute -inset-4 rounded-full border border-zinc-800/80" />
              <div className="absolute -inset-8 rounded-full border border-dashed border-indigo-500/20 animate-[spin_45s_linear_infinite_reverse]" />

              {/* Glowing ambient ring */}
              <div className="absolute inset-2 rounded-full bg-gradient-to-tr from-sky-500/20 via-indigo-500/10 to-transparent blur-md -z-10" />

              {/* Actual Profile Photo */}
              <div className="relative w-56 h-56 sm:w-64 sm:h-64 rounded-full p-1 bg-gradient-to-tr from-zinc-700 via-zinc-500 to-zinc-800 shadow-2xl overflow-hidden group">
                <img
                  src={nandanPhoto}
                  alt="Nandan Kumar Sharma"
                  className="w-full h-full object-cover rounded-full filter contrast-[1.03] group-hover:scale-105 transition-transform duration-500"
                />
              </div>

              {/* Floating 3D Badge 1: Top Right */}
              <div className="absolute -top-3 -right-3 px-3 py-1.5 rounded-full bg-zinc-950/90 border border-zinc-700/90 text-[11px] font-mono text-zinc-200 shadow-xl flex items-center gap-1.5 backdrop-blur-md">
                <Bot className="w-3.5 h-3.5 text-sky-400" />
                <span>RAG & Agentic AI</span>
              </div>

              {/* Floating 3D Badge 2: Bottom Left */}
              <div className="absolute -bottom-2 -left-4 px-3 py-1.5 rounded-full bg-zinc-950/90 border border-zinc-700/90 text-[11px] font-mono text-zinc-200 shadow-xl flex items-center gap-1.5 backdrop-blur-md">
                <Code2 className="w-3.5 h-3.5 text-indigo-400" />
                <span>Python & FastAPI</span>
              </div>

            </div>
          </TiltCard>
        </div>

      </div>

      {/* Interactive Python Code Studio (Tabbed Window) */}
      <div className="w-full rounded-2xl bg-zinc-950/90 border border-zinc-800/90 overflow-hidden shadow-2xl backdrop-blur-md mb-8">
        
        {/* Studio Window Bar */}
        <div className="flex items-center justify-between px-4 py-2.5 bg-zinc-900/60 border-b border-zinc-800/80">
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-red-500/80"></span>
              <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80"></span>
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80"></span>
            </div>
            
            {/* Tabs */}
            <div className="flex items-center gap-1 font-mono text-xs">
              <button
                onClick={() => setActiveTab('engineer.py')}
                className={`px-3 py-1 rounded-md transition-colors ${
                  activeTab === 'engineer.py'
                    ? 'bg-zinc-800 text-sky-400 font-semibold'
                    : 'text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800/50'
                }`}
              >
                engineer.py
              </button>
              <button
                onClick={() => setActiveTab('haystack_patch.py')}
                className={`px-3 py-1 rounded-md transition-colors flex items-center gap-1 ${
                  activeTab === 'haystack_patch.py'
                    ? 'bg-zinc-800 text-indigo-400 font-semibold'
                    : 'text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800/50'
                }`}
              >
                <span>haystack_patch.py</span>
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
              </button>
              <button
                onClick={() => setActiveTab('agents.py')}
                className={`px-3 py-1 rounded-md transition-colors ${
                  activeTab === 'agents.py'
                    ? 'bg-zinc-800 text-emerald-400 font-semibold'
                    : 'text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800/50'
                }`}
              >
                agents.py
              </button>
            </div>
          </div>

          <span className="text-[11px] font-mono text-zinc-500 hidden sm:inline">
            Python 3.12 / Typed OOP
          </span>
        </div>

        {/* Code Body */}
        <div className="p-4 sm:p-5 font-mono text-xs leading-relaxed overflow-x-auto text-zinc-300">
          {activeTab === 'engineer.py' && (
            <div className="space-y-1">
              <div><span className="text-purple-400">from</span> <span className="text-zinc-200">dataclasses</span> <span className="text-purple-400">import</span> <span className="text-zinc-200">dataclass, field</span></div>
              <div><span className="text-purple-400">from</span> <span className="text-zinc-200">typing</span> <span className="text-purple-400">import</span> <span className="text-zinc-200">List</span></div>
              <div className="h-1"></div>
              <div><span className="text-purple-400">class</span> <span className="text-sky-300 font-bold">AIEngineer</span>:</div>
              <div className="pl-4"><span className="text-zinc-500">"""Architecting robust RAG pipelines and supervisor multi-agent graphs."""</span></div>
              <div className="pl-4"><span className="text-purple-400">def</span> <span className="text-blue-300">__init__</span>(<span className="text-zinc-400">self</span>):</div>
              <div className="pl-8"><span className="text-zinc-400">self</span>.name = <span className="text-emerald-300">"Nandan Kumar Sharma"</span></div>
              <div className="pl-8"><span className="text-zinc-400">self</span>.core_stack = [<span className="text-emerald-300">"Python"</span>, <span className="text-emerald-300">"FastAPI"</span>, <span className="text-emerald-300">"LangGraph"</span>, <span className="text-emerald-300">"ChromaDB"</span>, <span className="text-emerald-300">"Docker"</span>]</div>
              <div className="pl-8"><span className="text-zinc-400">self</span>.open_source = <span className="text-emerald-300">"deepset-ai/haystack (Merged PR #13755)"</span></div>
              <div className="pl-8"><span className="text-zinc-400">self</span>.problem_solving = <span className="text-amber-300">"250+ DSA Solved (LeetCode & takeUforward)"</span></div>
              <div className="pl-4 mt-1"><span className="text-purple-400">def</span> <span className="text-blue-300">build_invariants</span>(<span className="text-zinc-400">self</span>):</div>
              <div className="pl-8 text-zinc-500 italic"># Prevent unintended mutations, enforce evaluation metrics, deliver testable code</div>
              <div className="pl-8"><span className="text-purple-400">return</span> {'{'}<span className="text-emerald-300">"reproducibility"</span>: <span className="text-amber-300">True</span>, <span className="text-emerald-300">"type_safety"</span>: <span className="text-amber-300">True</span>, <span className="text-emerald-300">"status"</span>: <span className="text-emerald-300">"Production Ready"</span>{'}'}</div>
            </div>
          )}

          {activeTab === 'haystack_patch.py' && (
            <div className="space-y-1">
              <div className="text-zinc-500"># deepset-ai/haystack - PR #13755 (Merged into Core)</div>
              <div><span className="text-purple-400">from</span> <span className="text-zinc-200">dataclasses</span> <span className="text-purple-400">import</span> <span className="text-zinc-200">replace</span></div>
              <div><span className="text-purple-400">from</span> <span className="text-zinc-200">haystack.dataclasses</span> <span className="text-purple-400">import</span> <span className="text-zinc-200">Document</span></div>
              <div className="h-1"></div>
              <div><span className="text-purple-400">def</span> <span className="text-blue-300">update_by_filter</span>(<span className="text-zinc-400">self</span>, <span className="text-zinc-200">filters</span>, <span className="text-zinc-200">meta</span>):</div>
              <div className="pl-4 text-red-400/90 line-through"># BUG: doc.meta.update(meta) caused shared memory mutations across stores</div>
              <div className="pl-4 text-emerald-400 font-semibold">+ updated_doc = replace(doc, meta={'{'}**doc.meta, **meta{'}'})</div>
              <div className="pl-4 text-emerald-400 font-semibold">+ self._storage[doc_id] = updated_doc  # Enforces pure immutable isolation</div>
              <div className="pl-4 text-zinc-400"># Result: 421 unit tests passed, 0 document isolation leaks</div>
            </div>
          )}

          {activeTab === 'agents.py' && (
            <div className="space-y-1">
              <div className="text-zinc-500"># TripMate AI: Multi-Agent Supervisor Graph with LangGraph & MCP</div>
              <div><span className="text-purple-400">from</span> <span className="text-zinc-200">langgraph.graph</span> <span className="text-purple-400">import</span> <span className="text-zinc-200">StateGraph, END</span></div>
              <div><span className="text-purple-400">from</span> <span className="text-zinc-200">tripmate.mcp</span> <span className="text-purple-400">import</span> <span className="text-zinc-200">TavilyHotels, AviationStack, OpenWeather</span></div>
              <div className="h-1"></div>
              <div>workflow = StateGraph(AgentState)</div>
              <div>workflow.add_node(<span className="text-emerald-300">"supervisor"</span>, supervisor_agent)</div>
              <div>workflow.add_node(<span className="text-emerald-300">"hotel_specialist"</span>, hotel_agent)</div>
              <div>workflow.add_node(<span className="text-emerald-300">"flight_specialist"</span>, flight_agent)</div>
              <div>workflow.add_conditional_edges(<span className="text-emerald-300">"supervisor"</span>, route_tools)</div>
              <div className="text-zinc-500 italic"># Evaluated with LLM-as-a-Judge for correctness, coherence & latency</div>
            </div>
          )}
        </div>

      </div>

      {/* Quick Stats Grid with 3D depth cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {stats.map((s, idx) => (
          <TiltCard
            key={idx}
            className="p-4 rounded-xl bg-zinc-900/60 border border-zinc-800/90 backdrop-blur-sm"
          >
            <div className="text-2xl sm:text-3xl font-extrabold font-mono text-white mb-0.5">
              {s.value}
            </div>
            <div className="text-xs font-medium text-zinc-400">{s.label}</div>
          </TiltCard>
        ))}
      </div>

    </header>
  );
}
