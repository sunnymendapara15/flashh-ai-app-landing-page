import React from 'react';
import { MessageSquare, Cpu, Rocket, ArrowRight } from 'lucide-react';
import { LANDING_DATA } from '../data/landingData';

const stepIcons = [MessageSquare, Cpu, Rocket];

export const HowItWorks = () => {
  return (
    <section id="how-it-works" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-semibold mb-4">
            ⚡ Ultra-Fast 3-Step Lifecycle
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-4">
            How Flashh turns words into <span className="text-gradient-brand">live execution</span>
          </h2>
          <p className="text-slate-400 text-base sm:text-lg">
            No confusing flowcharts or tedious parameter mapping. Just conversation, automated verification, and instant deployment.
          </p>
        </div>

        {/* 3 Step Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
          {LANDING_DATA.howItWorks.map((item, index) => {
            const Icon = stepIcons[index] || MessageSquare;

            return (
              <div
                key={item.step}
                className="glass-panel p-8 rounded-3xl border border-white/10 relative group hover:border-indigo-500/30 transition-all flex flex-col justify-between"
              >
                {/* Step badge */}
                <div>
                  <div className="flex items-center justify-between mb-8">
                    <div className="w-14 h-14 rounded-2xl bg-indigo-600/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400 group-hover:bg-indigo-600 group-hover:text-white transition-all shadow-lg shadow-indigo-950">
                      <Icon className="w-7 h-7" />
                    </div>
                    <span className="text-3xl font-mono font-extrabold text-slate-700 group-hover:text-indigo-400/40 transition-colors">
                      {item.step}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-white mb-3">
                    {item.title}
                  </h3>

                  <p className="text-slate-400 text-sm leading-relaxed">
                    {item.desc}
                  </p>
                </div>

                <div className="mt-8 pt-4 border-t border-white/5 text-xs text-indigo-400 font-semibold flex items-center gap-1">
                  Step details <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
