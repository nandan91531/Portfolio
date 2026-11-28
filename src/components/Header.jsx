import React, { useState, useEffect } from 'react';
import { Github, Linkedin, Mail, ArrowUpRight, Copy, Check, FileText, MapPin, Sparkles, Code2, Bot, Layers, Download, Terminal, CheckCircle2, Cpu, Award, GitPullRequest } from 'lucide-react';
import { personal, stats } from '../data/portfolioData';
import nandanPhoto from '../assets/nandan.jpg';
import TiltCard from './TiltCard';

export default function Header({ onOpenResume }) {
  const [copied, setCopied] = useState(false);
  const [copiedCode, setCopiedCode] = useState(false);
  const [activeTab, setActiveTab] = useState('engineer.py');

  // Dynamic Typewriter Roles
  const dynamicRoles = [
    "AI Engineer & Python Developer",
    "LangGraph Multi-Agent Architect",
    "deepset Haystack Contributor (PR #13755)",
    "Production RAG & Vector Search Builder",
    "FastAPI & Distributed Systems Engineer",
  ];
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const current = dynamicRoles[roleIndex];
    let timeout;

    if (!isDeleting && displayedText === current) {
      timeout = setTimeout(() => setIsDeleting(true), 2000);
    } else if (isDeleting && displayedText === '') {
      setIsDeleting(false);
      setRoleIndex((prev) => (prev + 1) % dynamicRoles.length);
    } else {
      const speed = isDeleting ? 30 : 55;
      timeout = setTimeout(() => {
        setDisplayedText(
          isDeleting
            ? current.substring(0, displayedText.length - 1)
            : current.substring(0, displayedText.length + 1)
        );
      }, speed);
    }

    return () => clearTimeout(timeout);
  }, [displayedText, isDeleting, roleIndex]);

  const copyEmail = () => {
    navigator.clipboard.writeText(personal.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const codeSnippets = {
    'engineer.py': `from dataclasses import dataclass, field
from typing import List

@dataclass(frozen=True)
class AIEngineer:
    name: str = "Nandan Kumar Sharma"
    stack: List[str] = field(default_factory=lambda: [
        "Python", "LangGraph", "ChromaDB", "FastAPI", "Docker"
    ])

    def verify_systems(self) -> dict:
        return {"reproducibility": True, "type_safety": True, "status": "Production Ready"}`,
    'haystack_patch.py': `# deepset-ai/haystack PR #13755
from dataclasses import replace

def update_by_filter(self, filters, meta):
    # Bugfix: enforce pure immutable isolation
    updated_doc = replace(doc, meta={**doc.meta, **meta})
    self._storage[doc_id] = updated_doc
    # Result: 421 passed, 8 skipped`,
    'agents.py': `# TripMate AI: Multi-Agent Supervisor Graph
from langgraph.graph import StateGraph, END

workflow = StateGraph(AgentState)
workflow.add_node("supervisor", supervisor_agent)
workflow.add_node("hotel_specialist", hotel_agent)
workflow.add_node("flight_specialist", flight_agent)
workflow.add_conditional_edges("supervisor", route_tools)`
  };

  const copyActiveCode = () => {
    navigator.clipboard.writeText(codeSnippets[activeTab]);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2000);
  };

  return (
    <header className="pt-24 pb-14 border-b border-zinc-800/80 relative">
      
      {/* Top Hero Grid: Bio on left, 3D photo on right */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center mb-10">
        
        {/* Left Column: Personal Brand */}
        <div className="lg:col-span-7 flex flex-col items-start text-left">
          
          {/* Status Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900/90 border border-slate-700/80 text-slate-200 text-xs font-mono mb-5 shadow-sm">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            <span className="font-medium">Open to AI & Software Engineering Roles</span>
          </div>

          {/* Name & Headline */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight font-display bg-gradient-to-r from-white via-slate-100 to-sky-400 bg-clip-text text-transparent mb-2">
            {personal.name}
          </h1>
          {/* Dynamic Cycling Role / Headline with Blinking Cursor */}
          <div className="h-9 mb-4 flex items-center">
            <div className="inline-flex items-center gap-2 font-mono text-sm sm:text-base font-bold text-slate-200">
              <span className="text-sky-400 font-extrabold">{'>'}</span>
              <span className="bg-gradient-to-r from-sky-400 via-indigo-300 to-emerald-300 bg-clip-text text-transparent font-bold">
                {displayedText}
              </span>
              <span className="w-2 h-4 bg-sky-400 animate-pulse inline-block" />
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3.5 text-xs font-mono text-slate-300 mb-6">
            <span className="flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-sky-400" />
              {personal.location}
            </span>
            <span className="text-slate-600">•</span>
            <span className="inline-flex items-center gap-1.5 text-slate-100 font-medium">
              <img src="/bit-logo.png" alt="BIT Bangalore" className="w-4 h-4 object-contain rounded-full bg-white p-[1px]" />
              {personal.college} (CGPA {personal.cgpa})
            </span>
          </div>

          {/* Highlighted Bio / Intro Statement */}
          <p className="text-slate-200 text-sm sm:text-base leading-relaxed mb-6 max-w-xl font-normal">
            I write Python with strict <span className="text-sky-400 font-semibold underline decoration-sky-500/40 underline-offset-4">object-oriented design</span>: clean abstraction layers, immutable data models, and backends that do not fail silently in production. From patching document mutation bugs in <span className="text-indigo-400 font-semibold">deepset Haystack</span> to building <span className="text-emerald-400 font-semibold">multi-agent LangGraph workflows</span> and <span className="text-sky-400 font-semibold">RAG pipelines</span> with ChromaDB and Whisper, I treat AI systems as modular, testable software.
          </p>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center gap-3 w-full sm:w-auto">
            <a
              href="/Nandan_Sharma_Resume.pdf"
              download="Nandan_Sharma_Resume.pdf"
              className="px-5 py-2.5 rounded-lg bg-white hover:bg-slate-100 text-slate-950 font-bold text-xs flex items-center gap-2 transition-all shadow-lg shadow-white/10 hover:scale-105"
            >
              <Download className="w-4 h-4 text-slate-950" />
              <span>Download Resume (PDF)</span>
            </a>

            <button
              onClick={onOpenResume}
              className="px-4 py-2.5 rounded-lg bg-slate-900/90 hover:bg-slate-800 text-slate-200 hover:text-white text-xs font-medium border border-slate-700/80 transition-colors flex items-center gap-1.5"
            >
              <FileText className="w-3.5 h-3.5 text-slate-300" />
              <span>Preview</span>
            </button>

            <button
              onClick={copyEmail}
              className="px-4 py-2.5 rounded-lg bg-slate-900/90 hover:bg-slate-800 text-slate-200 text-xs font-mono border border-slate-700/80 transition-colors flex items-center gap-2"
              title="Copy Email"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-400" />
                  <span className="text-emerald-400 font-medium">Copied!</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5 text-slate-400" />
                  <span>{personal.email}</span>
                </>
              )}
            </button>

            <div className="flex items-center gap-2">
              <a
                href={personal.github}
                target="_blank"
                rel="noreferrer"
                className="p-2.5 rounded-lg bg-slate-900/90 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-700/80 transition-colors"
                title="GitHub"
              >
                <Github className="w-4 h-4" />
              </a>
              <a
                href={personal.linkedin}
                target="_blank"
                rel="noreferrer"
                className="p-2.5 rounded-lg bg-slate-900/90 hover:bg-slate-800 text-slate-300 hover:text-sky-400 border border-slate-700/80 transition-colors"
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
      <div className="w-full rounded-2xl bg-[#0b0f19] border border-slate-800 overflow-hidden shadow-2xl mb-8">
        
        {/* Studio Window Bar */}
        <div className="flex items-center justify-between px-4 py-2.5 bg-[#0f1422] border-b border-slate-800">
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-red-500/90"></span>
              <span className="w-2.5 h-2.5 rounded-full bg-amber-500/90"></span>
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/90"></span>
            </div>
            
            {/* Tabs */}
            <div className="flex items-center gap-1 font-mono text-xs">
              <button
                onClick={() => setActiveTab('engineer.py')}
                className={`px-3 py-1 rounded-md transition-colors ${
                  activeTab === 'engineer.py'
                    ? 'bg-slate-800 text-sky-400 font-semibold'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
                }`}
              >
                engineer.py
              </button>
              <button
                onClick={() => setActiveTab('haystack_patch.py')}
                className={`px-3 py-1 rounded-md transition-colors flex items-center gap-1.5 ${
                  activeTab === 'haystack_patch.py'
                    ? 'bg-slate-800 text-indigo-400 font-semibold'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
                }`}
              >
                <span>haystack_patch.py</span>
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
              </button>
              <button
                onClick={() => setActiveTab('agents.py')}
                className={`px-3 py-1 rounded-md transition-colors ${
                  activeTab === 'agents.py'
                    ? 'bg-slate-800 text-emerald-400 font-semibold'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
                }`}
              >
                agents.py
              </button>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-[11px] font-mono text-slate-400 hidden sm:inline">
              Python 3.12 / Typed OOP
            </span>
            <button
              onClick={copyActiveCode}
              className="px-2.5 py-1 rounded bg-slate-800/80 hover:bg-slate-700 text-slate-300 hover:text-white text-[11px] font-mono flex items-center gap-1.5 transition-colors border border-slate-700/60"
              title="Copy snippet"
            >
              {copiedCode ? (
                <>
                  <Check className="w-3 h-3 text-emerald-400" />
                  <span className="text-emerald-400 font-semibold">Copied!</span>
                </>
              ) : (
                <>
                  <Copy className="w-3 h-3 text-slate-400" />
                  <span>Copy</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Code Body */}
        <div className="p-4 sm:p-5 font-mono text-xs sm:text-sm leading-relaxed overflow-x-auto text-slate-200">
          {activeTab === 'engineer.py' && (
            <div className="space-y-1">
              <div><span className="text-purple-400">from</span> <span className="text-slate-200">dataclasses</span> <span className="text-purple-400">import</span> <span className="text-slate-200">dataclass, field</span></div>
              <div><span className="text-purple-400">from</span> <span className="text-slate-200">typing</span> <span className="text-purple-400">import</span> <span className="text-slate-200">List</span></div>
              <div className="h-1"></div>
              <div><span className="text-purple-400">class</span> <span className="text-sky-300 font-bold">AIEngineer</span>:</div>
              <div className="pl-4"><span className="text-slate-400">"""Architecting robust RAG pipelines and supervisor multi-agent graphs."""</span></div>
              <div className="pl-4"><span className="text-purple-400">def</span> <span className="text-blue-300">__init__</span>(<span className="text-slate-300">self</span>):</div>
              <div className="pl-8"><span className="text-slate-300">self</span>.name = <span className="text-emerald-300">"Nandan Kumar Sharma"</span></div>
              <div className="pl-8"><span className="text-slate-300">self</span>.core_stack = [<span className="text-emerald-300">"Python"</span>, <span className="text-emerald-300">"FastAPI"</span>, <span className="text-emerald-300">"LangGraph"</span>, <span className="text-emerald-300">"ChromaDB"</span>, <span className="text-emerald-300">"Docker"</span>]</div>
              <div className="pl-8"><span className="text-slate-300">self</span>.open_source = <span className="text-emerald-300">"deepset-ai/haystack (Merged PR #13755)"</span></div>
              <div className="pl-8"><span className="text-slate-300">self</span>.problem_solving = <span className="text-amber-300">"250+ DSA Solved (LeetCode & takeUforward)"</span></div>
              <div className="pl-4 mt-1"><span className="text-purple-400">def</span> <span className="text-blue-300">build_invariants</span>(<span className="text-slate-300">self</span>):</div>
              <div className="pl-8 text-slate-400 italic"># Prevent unintended mutations, enforce evaluation metrics, deliver testable code</div>
              <div className="pl-8"><span className="text-purple-400">return</span> {'{'}<span className="text-emerald-300">"reproducibility"</span>: <span className="text-amber-300">True</span>, <span className="text-emerald-300">"type_safety"</span>: <span className="text-amber-300">True</span>, <span className="text-emerald-300">"status"</span>: <span className="text-emerald-300">"Production Ready"</span>{'}'}</div>
            </div>
          )}

          {activeTab === 'haystack_patch.py' && (
            <div className="space-y-1">
              <div className="text-slate-400"># deepset-ai/haystack - PR #13755 (Merged into Core)</div>
              <div><span className="text-purple-400">from</span> <span className="text-slate-200">dataclasses</span> <span className="text-purple-400">import</span> <span className="text-slate-200">replace</span></div>
              <div><span className="text-purple-400">from</span> <span className="text-slate-200">haystack.dataclasses</span> <span className="text-purple-400">import</span> <span className="text-slate-200">Document</span></div>
              <div className="h-1"></div>
              <div><span className="text-purple-400">def</span> <span className="text-blue-300">update_by_filter</span>(<span className="text-slate-300">self</span>, <span className="text-slate-200">filters</span>, <span className="text-slate-200">meta</span>):</div>
              <div className="pl-4 text-red-400/90 font-mono"># BUG: doc.meta.update(meta) caused shared memory mutations across stores</div>
              <div className="pl-4 text-emerald-400 font-semibold">+ updated_doc = replace(doc, meta={'{'}**doc.meta, **meta{'}'})</div>
              <div className="pl-4 text-emerald-400 font-semibold">+ self._storage[doc_id] = updated_doc  # Enforces pure immutable isolation</div>
              <div className="pl-4 text-slate-300"># Result: 421 unit tests passed, 0 document isolation leaks</div>
            </div>
          )}

          {activeTab === 'agents.py' && (
            <div className="space-y-1">
              <div className="text-slate-400"># TripMate AI: Multi-Agent Supervisor Graph with LangGraph & MCP</div>
              <div><span className="text-purple-400">from</span> <span className="text-slate-200">langgraph.graph</span> <span className="text-purple-400">import</span> <span className="text-slate-200">StateGraph, END</span></div>
              <div><span className="text-purple-400">from</span> <span className="text-slate-200">tripmate.mcp</span> <span className="text-purple-400">import</span> <span className="text-slate-200">TavilyHotels, AviationStack, OpenWeather</span></div>
              <div className="h-1"></div>
              <div>workflow = StateGraph(AgentState)</div>
              <div>workflow.add_node(<span className="text-emerald-300">"supervisor"</span>, supervisor_agent)</div>
              <div>workflow.add_node(<span className="text-emerald-300">"hotel_specialist"</span>, hotel_agent)</div>
              <div>workflow.add_node(<span className="text-emerald-300">"flight_specialist"</span>, flight_agent)</div>
              <div>workflow.add_conditional_edges(<span className="text-emerald-300">"supervisor"</span>, route_tools)</div>
              <div className="text-slate-400 italic"># Evaluated with LLM-as-a-Judge for correctness, coherence & latency</div>
            </div>
          )}
        </div>

      </div>

      {/* Quick Stats Grid with 3D depth cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {stats.map((s, idx) => (
          <TiltCard
            key={idx}
            className="p-5 rounded-xl bg-[#0e1322] border border-slate-800 hover:border-slate-700 shadow-xl relative overflow-hidden group transition-all"
          >
            <div className="flex items-center justify-between mb-2">
              <div className="text-2xl sm:text-3xl font-extrabold font-mono text-white group-hover:text-sky-400 transition-colors">
                {s.value}
              </div>
              <div className="p-2 rounded-lg bg-slate-900 border border-slate-800 text-slate-400 group-hover:text-sky-400 group-hover:border-sky-500/30 transition-colors">
                {idx === 0 && <Terminal className="w-4 h-4 text-sky-400" />}
                {idx === 1 && <GitPullRequest className="w-4 h-4 text-emerald-400" />}
                {idx === 2 && <Award className="w-4 h-4 text-amber-400" />}
              </div>
            </div>
            <div className="text-xs font-semibold text-slate-300">{s.label}</div>
          </TiltCard>
        ))}
      </div>

    </header>
  );
}
