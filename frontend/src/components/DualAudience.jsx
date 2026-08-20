import React from 'react';
import { CheckCircle2, Quote, ArrowRight, UserCheck, Terminal, Cpu, ShieldCheck, Zap } from 'lucide-react';
import { LANDING_DATA } from '../data/landingData';

export const DualAudience = ({ audience, setAudience }) => {
  const currentData = LANDING_DATA.audienceTabs[audience];

  return (
    <section id="solutions" className="py-24 relative overflow-hidden bg-surface-100/40 border-y border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-semibold mb-4">
            <Zap className="w-3.5 h-3.5" />
            Designed for Every Team
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-4">
            One platform, <span className="text-gradient-brand">two superpowers</span>
          </h2>
          <p className="text-slate-400 text-base sm:text-lg mb-8">
            Whether you want effortless natural language setup or deep API and code customization, Flashh gives you the right interface.
          </p>

          {/* Toggle Button */}
          <div className="inline-flex p-1.5 rounded-2xl bg-surface-200 border border-white/10 shadow-lg">
            <button
              onClick={() => setAudience('nonTech')}
              className={`px-6 py-2.5 rounded-xl font-bold text-sm transition-all ${
                audience === 'nonTech'
                  ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/30'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Non-Tech Creators & Ops
            </button>
            <button
              onClick={() => setAudience('tech')}
              className={`px-6 py-2.5 rounded-xl font-bold text-sm transition-all ${
                audience === 'tech'
                  ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/30'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Developers & Architects
            </button>
          </div>
        </div>

        {/* Content Box */}
        <div className="glass-panel p-8 sm:p-12 rounded-3xl border border-white/10 relative">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            
            {/* Left Points */}
            <div className="lg:col-span-7">
              <span className="text-xs font-bold uppercase tracking-wider text-indigo-400 mb-2 block">
                {audience === 'nonTech' ? 'Zero-Code Paradigm' : 'Developer-First Extensibility'}
              </span>
              <h3 className="text-2xl sm:text-4xl font-extrabold text-white mb-4">
                {currentData.title}
              </h3>
              <p className="text-slate-300 text-base mb-8 leading-relaxed">
                {currentData.tagline}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {currentData.points.map((point, idx) => (
                  <div key={idx} className="flex items-start gap-3.5">
                    <div className="p-1 rounded-full bg-emerald-500/10 text-emerald-400 mt-1 shrink-0">
                      <CheckCircle2 className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="font-bold text-white text-sm mb-1">{point.title}</h4>
                      <p className="text-xs text-slate-400 leading-relaxed">{point.desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-8 pt-6 border-t border-white/10 flex items-center gap-4">
                <a
                  href="#demo"
                  className="px-6 py-3 rounded-xl bg-white text-slate-950 font-bold text-xs sm:text-sm hover:bg-slate-100 transition-colors flex items-center gap-2"
                >
                  Experience the Flow
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Right Quote / Showcase Panel */}
            <div className="lg:col-span-5">
              <div className="p-8 rounded-2xl bg-surface-200/90 border border-white/10 relative shadow-2xl">
                <Quote className="w-10 h-10 text-indigo-500/30 mb-4" />
                <p className="text-slate-200 text-base italic leading-relaxed mb-6">
                  "{currentData.quote}"
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-full bg-gradient-to-tr from-indigo-500 to-blue-500 flex items-center justify-center font-bold text-white text-sm">
                    {currentData.author.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div>
                    <div className="font-bold text-white text-sm">{currentData.author}</div>
                    <div className="text-xs text-slate-400">{currentData.role}</div>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};
