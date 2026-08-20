import React, { useState } from 'react';
import { Play, Sparkles, CheckCircle2, ArrowRight, Code2, Layers, Check, Copy, RefreshCw, Terminal, Cpu, Zap } from 'lucide-react';
import { LANDING_DATA } from '../data/landingData';

export const InteractivePlayground = () => {
  const [selectedPreset, setSelectedPreset] = useState(LANDING_DATA.demoPresets[0]);
  const [isRunning, setIsRunning] = useState(false);
  const [viewMode, setViewMode] = useState('visual'); // 'visual' | 'code'
  const [activeStep, setActiveStep] = useState(4);
  const [copied, setCopied] = useState(false);

  const handleSimulateRun = () => {
    setIsRunning(true);
    setActiveStep(1);

    const interval = setInterval(() => {
      setActiveStep((prev) => {
        if (prev >= selectedPreset.nodes.length) {
          clearInterval(interval);
          setIsRunning(false);
          return selectedPreset.nodes.length;
        }
        return prev + 1;
      });
    }, 600);
  };

  const handleCopyCode = () => {
    navigator.clipboard.writeText(selectedPreset.outputSample);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="demo" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-semibold mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            Live Automation Simulator
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-4">
            Watch natural language become <span className="text-gradient-brand">executable logic</span>
          </h2>
          <p className="text-slate-400 text-base sm:text-lg">
            Pick a use case below or simulate the execution step-by-step. Flashh handles routing, authentication, and state management in real time.
          </p>
        </div>

        {/* Preset Selector Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-3 mb-10">
          {LANDING_DATA.demoPresets.map((preset) => (
            <button
              key={preset.id}
              onClick={() => {
                setSelectedPreset(preset);
                setActiveStep(preset.nodes.length);
                setIsRunning(false);
              }}
              className={`px-5 py-3 rounded-xl font-medium text-sm transition-all flex items-center gap-2.5 border ${
                selectedPreset.id === preset.id
                  ? 'bg-indigo-600/20 border-indigo-500 text-white shadow-lg shadow-indigo-500/20'
                  : 'bg-surface-100/80 border-white/5 text-slate-400 hover:text-white hover:border-white/15'
              }`}
            >
              <span className={`w-2 h-2 rounded-full ${selectedPreset.id === preset.id ? 'bg-indigo-400 animate-pulse' : 'bg-slate-600'}`} />
              <span className="font-semibold">{preset.category}:</span>
              <span className="truncate max-w-[200px] sm:max-w-none">{preset.apps.join(" → ")}</span>
            </button>
          ))}
        </div>

        {/* Playground Interactive Card */}
        <div className="glass-panel rounded-3xl border border-white/10 overflow-hidden shadow-2xl shadow-black/80">
          
          {/* Top Bar / Terminal Header */}
          <div className="p-4 sm:p-5 bg-surface-100/90 border-b border-white/10 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1.5">
                <span className="w-3 h-3 rounded-full bg-rose-500/80" />
                <span className="w-3 h-3 rounded-full bg-amber-500/80" />
                <span className="w-3 h-3 rounded-full bg-emerald-500/80" />
              </div>
              <span className="text-xs font-mono text-slate-400 pl-2 border-l border-white/10 hidden sm:inline">
                workflow://flashh.ai/v2/{selectedPreset.id}
              </span>
            </div>

            {/* Visual vs Code Tab */}
            <div className="flex items-center gap-2">
              <div className="bg-surface-200 p-1 rounded-lg border border-white/5 flex text-xs">
                <button
                  onClick={() => setViewMode('visual')}
                  className={`px-3 py-1.5 rounded-md flex items-center gap-1.5 font-medium transition-colors ${
                    viewMode === 'visual' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  <Layers className="w-3.5 h-3.5" />
                  Visual Graph
                </button>
                <button
                  onClick={() => setViewMode('code')}
                  className={`px-3 py-1.5 rounded-md flex items-center gap-1.5 font-medium transition-colors ${
                    viewMode === 'code' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  <Code2 className="w-3.5 h-3.5" />
                  JSON / API Payload
                </button>
              </div>

              <button
                onClick={handleSimulateRun}
                disabled={isRunning}
                className="px-4 py-1.5 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-black font-bold text-xs flex items-center gap-1.5 shadow-lg shadow-emerald-500/20 disabled:opacity-50 transition-all cursor-pointer"
              >
                {isRunning ? (
                  <>
                    <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                    Executing...
                  </>
                ) : (
                  <>
                    <Play className="w-3.5 h-3.5 fill-black" />
                    Simulate Run
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Prompt Banner */}
          <div className="p-5 bg-indigo-950/30 border-b border-white/5 flex items-start sm:items-center gap-3">
            <div className="p-2 rounded-lg bg-indigo-500/20 text-indigo-400 shrink-0">
              <Zap className="w-4 h-4" />
            </div>
            <div className="flex-1">
              <div className="text-[11px] uppercase tracking-wider font-semibold text-indigo-300">Natural Language Prompt</div>
              <p className="text-sm sm:text-base font-medium text-white italic">"{selectedPreset.prompt}"</p>
            </div>
          </div>

          {/* Content Area */}
          <div className="p-6 sm:p-8 bg-surface-DEFAULT/50 min-h-[380px]">
            {viewMode === 'visual' ? (
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4 relative">
                {selectedPreset.nodes.map((node, index) => {
                  const isNodeActive = index < activeStep;
                  const isCurrent = index + 1 === activeStep && isRunning;

                  return (
                    <div
                      key={node.id}
                      className={`relative p-5 rounded-2xl transition-all duration-300 border ${
                        isNodeActive
                          ? 'bg-surface-100 border-indigo-500/40 shadow-xl shadow-indigo-950/40'
                          : 'bg-surface-100/40 border-white/5 opacity-40'
                      } ${isCurrent ? 'ring-2 ring-indigo-400 scale-[1.02]' : ''}`}
                    >
                      {/* Step Indicator */}
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-[11px] font-mono font-bold px-2 py-0.5 rounded bg-white/5 text-indigo-300">
                          Step 0{node.id}
                        </span>
                        {isNodeActive && (
                          <span className="flex items-center gap-1 text-[11px] font-semibold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full">
                            <CheckCircle2 className="w-3 h-3" />
                            {node.status}
                          </span>
                        )}
                      </div>

                      {/* Node Title */}
                      <h4 className="font-bold text-white text-sm mb-2 flex items-center gap-2">
                        {node.title}
                      </h4>

                      {/* Node Details */}
                      <p className="text-xs text-slate-400 leading-relaxed font-mono">
                        {node.detail}
                      </p>

                      {/* Node Connection Connector for Desktop */}
                      {index < selectedPreset.nodes.length - 1 && (
                        <div className="hidden md:block absolute -right-3 top-1/2 -translate-y-1/2 z-10">
                          <div className={`w-6 h-6 rounded-full flex items-center justify-center border ${
                            isNodeActive ? 'bg-indigo-600 border-indigo-400 text-white' : 'bg-surface-200 border-white/10 text-slate-500'
                          }`}>
                            <ArrowRight className="w-3 h-3" />
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="relative">
                <div className="absolute right-3 top-3 z-10">
                  <button
                    onClick={handleCopyCode}
                    className="p-2 rounded-lg bg-white/10 hover:bg-white/20 text-slate-300 transition-colors flex items-center gap-1.5 text-xs font-mono"
                  >
                    {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                    {copied ? 'Copied' : 'Copy Payload'}
                  </button>
                </div>
                <pre className="p-6 rounded-2xl bg-[#090C15] border border-white/10 text-emerald-400 font-mono text-xs sm:text-sm overflow-x-auto leading-relaxed">
                  <code>{selectedPreset.outputSample}</code>
                </pre>
              </div>
            )}
          </div>

          {/* Footer Status Bar */}
          <div className="px-6 py-4 bg-surface-100 border-t border-white/10 flex flex-wrap items-center justify-between gap-4 text-xs font-mono text-slate-400">
            <div className="flex items-center gap-4">
              <span className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-400" /> Edge Region: iad-1 (Virginia)
              </span>
              <span className="hidden sm:inline">Execution Latency: 24ms</span>
            </div>
            <div className="text-slate-400 flex items-center gap-2">
              <span>Verified App Security Tokens: <strong>Active</strong></span>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
