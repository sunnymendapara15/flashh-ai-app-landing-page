import React from 'react';
import { Zap, Github, Twitter, Linkedin, Heart } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="bg-[#05060A] border-t border-white/5 pt-16 pb-12 text-slate-400 text-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 mb-12">
          
          {/* Brand Col */}
          <div className="col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center text-white">
                <Zap className="w-4 h-4 fill-white" />
              </div>
              <span className="font-extrabold text-xl text-white">Flashh AI</span>
            </div>
            <p className="text-slate-400 text-xs sm:text-sm max-w-sm mb-6 leading-relaxed">
              Describe your idea, Flashh builds production automations and workflows with simple text conversation.
            </p>
            <div className="flex items-center gap-4">
              <a href="https://github.com" target="_blank" rel="noreferrer" className="text-slate-400 hover:text-white transition-colors">
                <Github className="w-4 h-4" />
              </a>
              <a href="https://twitter.com" target="_blank" rel="noreferrer" className="text-slate-400 hover:text-white transition-colors">
                <Twitter className="w-4 h-4" />
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="text-slate-400 hover:text-white transition-colors">
                <Linkedin className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Product Links */}
          <div>
            <h4 className="font-bold text-white text-xs uppercase tracking-wider mb-4">Product</h4>
            <ul className="space-y-2.5 text-xs">
              <li><a href="#features" className="hover:text-white transition-colors">Conversational Flow</a></li>
              <li><a href="#demo" className="hover:text-white transition-colors">App Ecosystem (500+)</a></li>
              <li><a href="#features" className="hover:text-white transition-colors">Autonomous Guardrails</a></li>
              <li><a href="#pricing" className="hover:text-white transition-colors">Pricing & Plans</a></li>
            </ul>
          </div>

          {/* Solutions */}
          <div>
            <h4 className="font-bold text-white text-xs uppercase tracking-wider mb-4">Solutions</h4>
            <ul className="space-y-2.5 text-xs">
              <li><a href="#solutions" className="hover:text-white transition-colors">For Sales & Revenue</a></li>
              <li><a href="#solutions" className="hover:text-white transition-colors">For Customer Ops</a></li>
              <li><a href="#solutions" className="hover:text-white transition-colors">For Software Engineers</a></li>
              <li><a href="#solutions" className="hover:text-white transition-colors">For DevOps & SRE</a></li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-bold text-white text-xs uppercase tracking-wider mb-4">Company</h4>
            <ul className="space-y-2.5 text-xs">
              <li><a href="#about" className="hover:text-white transition-colors">About Flashh</a></li>
              <li><a href="#careers" className="hover:text-white transition-colors">Careers (We're hiring)</a></li>
              <li><a href="#privacy" className="hover:text-white transition-colors">Privacy Policy</a></li>
              <li><a href="#security" className="hover:text-white transition-colors">Security & Trust</a></li>
            </ul>
          </div>

        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          <div>
            © {new Date().getFullYear()} Flashh AI, Inc. All rights reserved.
          </div>
          <div className="flex items-center gap-2 text-slate-500">
            <span className="w-2 h-2 rounded-full bg-emerald-500 inline-block animate-pulse" />
            All systems fully operational (99.99%)
          </div>
        </div>

      </div>
    </footer>
  );
};
