import React, { useState, useEffect } from 'react';
import { Sparkles, Menu, X, ArrowRight, Zap, ChevronRight, ShieldCheck, PlayCircle, Bot } from 'lucide-react';

export const Navbar = ({ audience, setAudience }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: "Features", href: "#features" },
    { label: "Interactive Demo", href: "#demo" },
    { label: "How It Works", href: "#how-it-works" },
    { label: "Testimonials", href: "#testimonials" },
    { label: "Pricing", href: "#pricing" },
    { label: "FAQ", href: "#faq" }
  ];

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled ? 'bg-[#07080D]/80 backdrop-blur-xl border-b border-white/10 shadow-2xl shadow-black/40 py-3' : 'bg-transparent py-5'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* Brand Logo */}
          <a href="#hero" className="flex items-center gap-2.5 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 via-blue-500 to-indigo-400 p-[1px] shadow-lg shadow-indigo-500/30 group-hover:shadow-indigo-500/50 transition-all">
              <div className="w-full h-full bg-[#090B12] rounded-[11px] flex items-center justify-center">
                <Zap className="w-5 h-5 text-indigo-400 group-hover:scale-110 transition-transform" />
              </div>
            </div>
            <div className="flex flex-col">
              <span className="font-extrabold text-xl tracking-tight text-white flex items-center gap-1.5">
                Flashh <span className="text-xs px-1.5 py-0.5 rounded-full bg-indigo-500/20 text-indigo-300 font-semibold border border-indigo-500/30">AI</span>
              </span>
            </div>
          </a>

          {/* Desktop Nav Links */}
          <nav className="hidden md:flex items-center gap-7">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-sm font-medium text-slate-300 hover:text-white transition-colors hover:scale-105 transform"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Role Toggle & CTAs */}
          <div className="hidden lg:flex items-center gap-4">
            <div className="bg-slate-900/90 p-1 rounded-full border border-white/10 flex items-center text-xs font-semibold">
              <button
                onClick={() => setAudience('nonTech')}
                className={`px-3 py-1.5 rounded-full transition-all duration-200 ${
                  audience === 'nonTech'
                    ? 'bg-gradient-to-r from-indigo-600 to-blue-600 text-white shadow-md'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                For Ops & Creators
              </button>
              <button
                onClick={() => setAudience('tech')}
                className={`px-3 py-1.5 rounded-full transition-all duration-200 ${
                  audience === 'tech'
                    ? 'bg-gradient-to-r from-indigo-600 to-blue-600 text-white shadow-md'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                For Engineers
              </button>
            </div>

            <a
              href="#pricing"
              className="text-sm font-semibold text-slate-300 hover:text-white px-3 py-2 transition-colors"
            >
              Sign In
            </a>

            <a
              href="#demo"
              className="relative inline-flex items-center justify-center p-0.5 text-xs font-semibold overflow-hidden rounded-full group bg-gradient-to-br from-indigo-500 to-blue-500 text-white shadow-lg shadow-indigo-500/25 hover:shadow-indigo-500/40 hover:scale-[1.02] active:scale-[0.98] transition-all"
            >
              <span className="relative px-4 py-2 transition-all ease-in duration-75 bg-[#090B12] rounded-full group-hover:bg-opacity-0 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-indigo-400 group-hover:text-white" />
                Build Free
              </span>
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center gap-2">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg bg-white/5 border border-white/10 text-slate-300 hover:text-white"
              aria-label="Toggle Navigation"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown */}
        {mobileMenuOpen && (
          <div className="md:hidden mt-4 pt-4 pb-6 border-t border-white/10 bg-[#090B12]/95 backdrop-blur-2xl rounded-2xl p-6 shadow-2xl">
            <div className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-base font-medium text-slate-300 hover:text-white py-1"
                >
                  {link.label}
                </a>
              ))}
              
              <div className="pt-4 border-t border-white/10 flex flex-col gap-3">
                <div className="text-xs text-slate-400 font-semibold uppercase tracking-wider">Viewing Mode</div>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={() => { setAudience('nonTech'); setMobileMenuOpen(false); }}
                    className={`py-2 px-3 text-xs font-semibold rounded-lg text-center border ${
                      audience === 'nonTech' ? 'bg-indigo-600 border-indigo-500 text-white' : 'border-white/10 text-slate-300'
                    }`}
                  >
                    Ops & Creators
                  </button>
                  <button
                    onClick={() => { setAudience('tech'); setMobileMenuOpen(false); }}
                    className={`py-2 px-3 text-xs font-semibold rounded-lg text-center border ${
                      audience === 'tech' ? 'bg-indigo-600 border-indigo-500 text-white' : 'border-white/10 text-slate-300'
                    }`}
                  >
                    Developers
                  </button>
                </div>

                <a
                  href="#demo"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full mt-2 py-3 text-center text-sm font-semibold rounded-xl bg-gradient-to-r from-indigo-600 to-blue-600 text-white shadow-lg shadow-indigo-500/25"
                >
                  Start Building Free
                </a>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};
