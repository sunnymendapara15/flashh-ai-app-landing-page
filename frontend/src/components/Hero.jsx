import React, { useState } from 'react';
import { Sparkles, ArrowRight, Play, CheckCircle2, Bot, Layers, ArrowUpRight, Zap, Shield } from 'lucide-react';
import { LANDING_DATA } from '../data/landingData';

export const Hero = ({ onOpenPlayground }) => {
  const [promptInput, setPromptInput] = useState("When Stripe receives a charge > $500, trigger HubSpot VIP tag, notify Slack, and draft thank-you in Gmail.");

  return (
    <section id="hero" className="relative pt-36 pb-20 md:pt-44 md:pb-32 overflow-hidden">
      {/* Background ambient gradient orbs */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] bg-indigo-600/15 rounded-full blur-[140px] pointer-events-none -z-10" />
      <div className="absolute top-1/3 left-1/4 w-[400px] h-[350px] bg-blue-600/10 rounded-full blur-[120px] pointer-events-none -z-10" />
      <div className="absolute top-1/2 right-1/4 w-[400px] h-[350px] bg-purple-600/10 rounded-full blur-[120px] pointer-events-none -z-10" />

      {/* Grid Pattern */}
      <div className="absolute inset-0 subtle-grid opacity-40 pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Pill */}
        <div className="flex flex-col items-center text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-500/10 border border-indigo-500/20 backdrop-blur-md mb-8 hover:border-indigo-500/40 transition-colors cursor-pointer group">
            <span className="flex h-2 w-2 rounded-full bg-indigo-400 animate-ping" />
            <span className="text-xs font-semibold text-indigo-300 group-hover:text-indigo-200">
              {LANDING_DATA.hero.announcement}
            </span>
            <ArrowRight className="w-3.5 h-3.5 text-indigo-400 group-hover:translate-x-0.5 transition-transform" />
          </div>

          {/* Main Headline */}
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-white max-w-5xl leading-[1.12] mb-6">
            {LANDING_DATA.hero.title}{" "}
            <span className="text-gradient-brand underline decoration-indigo-500/30 decoration-wavy decoration-2 underline-offset-8">
              {LANDING_DATA.hero.titleHighlight}
            </span>
          </h1>

          {/* Subheadline */}
          <p className="text-lg sm:text-xl text-slate-300 max-w-3xl leading-relaxed mb-10">
            {LANDING_DATA.hero.subtitle}
          </p>

          {/* Interactive Hero Input / Quick Prompt */}
          <div className="w-full max-w-3xl mb-12">
            <div className="glass-panel p-2.5 sm:p-3 rounded-2xl shadow-2xl shadow-indigo-950/50 border border-white/10 hover:border-indigo-500/30 transition-all">
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
                <div className="flex items-center gap-2.5 px-3 flex-1">
                  <Bot className="w-5 h-5 text-indigo-400 shrink-0" />
                  <input
                    type="text"
                    value={promptInput}
                    onChange={(e) => setPromptInput(e.target.value)}
                    placeholder="Describe any automation: e.g. Sync leads to CRM, alert on Slack..."
                    className="w-full bg-transparent text-sm sm:text-base text-white placeholder:text-slate-500 focus:outline-none"
                  />
                </div>
                <a
                  href="#demo"
                  className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-indigo-600 via-indigo-500 to-blue-600 hover:from-indigo-500 hover:to-blue-500 text-white font-semibold text-sm flex items-center justify-center gap-2 shadow-lg shadow-indigo-600/30 hover:scale-[1.02] active:scale-[0.98] transition-all shrink-0"
                >
                  <Zap className="w-4 h-4 fill-white" />
                  Generate Flow
                </a>
              </div>

              {/* Suggestions row */}
              <div className="mt-3 pt-3 border-t border-white/5 flex flex-wrap items-center gap-2 text-xs text-slate-400 px-2">
                <span className="text-slate-500 font-medium flex items-center gap-1">
                  <Sparkles className="w-3 h-3 text-indigo-400" /> Popular Prompts:
                </span>
                <button
                  onClick={() => setPromptInput("Sync Stripe refunds to Slack & update Notion dashboard")}
                  className="hover:text-indigo-300 bg-white/5 hover:bg-white/10 px-2.5 py-1 rounded-md transition-colors"
                >
                  💳 Stripe → Slack → Notion
                </button>
                <button
                  onClick={() => setPromptInput("Summarize incoming support emails with GPT-4 & file Jira ticket")}
                  className="hover:text-indigo-300 bg-white/5 hover:bg-white/10 px-2.5 py-1 rounded-md transition-colors"
                >
                  📧 Zendesk → AI → Jira
                </button>
                <button
                  onClick={() => setPromptInput("Monitor GitHub PRs, run security audit, notify team on Linear")}
                  className="hover:text-indigo-300 bg-white/5 hover:bg-white/10 px-2.5 py-1 rounded-md transition-colors hidden sm:inline-block"
                >
                  🐙 GitHub → Linear
                </button>
              </div>
            </div>
          </div>

          {/* Dual CTAs & Trust Badges */}
          <div className="flex flex-wrap items-center justify-center gap-4 mb-16">
            <a
              href="#demo"
              className="px-8 py-4 rounded-xl bg-white text-slate-950 font-bold text-sm sm:text-base hover:bg-slate-100 shadow-xl shadow-white/10 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center gap-2"
            >
              Start Free (No Credit Card)
              <ArrowRight className="w-4 h-4" />
            </a>
            <a
              href="#product-showcase"
              className="px-7 py-4 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-white font-semibold text-sm sm:text-base hover:border-white/20 transition-all flex items-center gap-2 backdrop-blur-sm"
            >
              <Play className="w-4 h-4 text-indigo-400 fill-indigo-400" />
              Watch 90-sec Walkthrough
            </a>
          </div>

          {/* Live Metrics Grid */}
          <div className="w-full grid grid-cols-2 md:grid-cols-4 gap-4 max-w-5xl">
            {LANDING_DATA.hero.metrics.map((metric, idx) => (
              <div
                key={idx}
                className="glass-panel p-5 rounded-2xl border border-white/5 text-center hover:border-indigo-500/20 transition-colors"
              >
                <div className="text-2xl sm:text-3xl font-extrabold text-white mb-1 tracking-tight">
                  {metric.value}
                </div>
                <div className="text-xs sm:text-sm text-slate-400 font-medium">
                  {metric.label}
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
};
