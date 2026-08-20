import React from 'react';
import { ArrowRight, Sparkles, Zap, ShieldCheck, Check } from 'lucide-react';

export const FinalCTA = () => {
  return (
    <section className="py-24 relative overflow-hidden">
      
      {/* Background radial glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[500px] bg-indigo-600/20 rounded-full blur-[160px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="glass-panel p-10 sm:p-16 rounded-3xl border border-indigo-500/30 text-center relative overflow-hidden shadow-2xl shadow-indigo-950">
          
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/30 text-indigo-300 text-xs font-bold mb-6">
            <Zap className="w-3.5 h-3.5 fill-indigo-400" />
            Join 12,000+ Teams Building with Flashh
          </div>

          <h2 className="text-3xl sm:text-6xl font-extrabold text-white tracking-tight max-w-3xl mx-auto mb-6 leading-tight">
            Stop building boilerplate. <span className="text-gradient-brand">Start describing.</span>
          </h2>

          <p className="text-slate-300 text-base sm:text-lg max-w-2xl mx-auto mb-10">
            Automate your first cross-app workflow in under 2 minutes. Free forever plan available with no credit card required.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 max-w-md mx-auto mb-8">
            <input
              type="email"
              placeholder="Enter your work email..."
              className="w-full px-5 py-4 rounded-xl bg-surface-200 border border-white/15 text-white placeholder:text-slate-500 text-sm focus:outline-none focus:border-indigo-500"
            />
            <button
              className="w-full sm:w-auto px-8 py-4 rounded-xl bg-white hover:bg-slate-100 text-slate-950 font-bold text-sm shrink-0 shadow-xl hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              Get Started
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-6 text-xs text-slate-400 font-medium">
            <span className="flex items-center gap-1.5"><Check className="w-3.5 h-3.5 text-emerald-400" /> Free 1,000 tasks/mo</span>
            <span className="flex items-center gap-1.5"><Check className="w-3.5 h-3.5 text-emerald-400" /> No credit card needed</span>
            <span className="flex items-center gap-1.5"><Check className="w-3.5 h-3.5 text-emerald-400" /> SOC2 Type II Certified</span>
          </div>

        </div>
      </div>
    </section>
  );
};
