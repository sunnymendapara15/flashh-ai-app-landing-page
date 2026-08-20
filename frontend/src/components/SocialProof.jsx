import React from 'react';
import { LANDING_DATA } from '../data/landingData';

export const SocialProof = () => {
  return (
    <section className="py-12 border-y border-white/5 bg-[#090B12]/50 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <p className="text-center text-xs font-bold uppercase tracking-widest text-slate-500 mb-8">
          Trusted by fast-moving teams at modern product companies
        </p>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-8 items-center justify-items-center opacity-60 hover:opacity-100 transition-opacity">
          {LANDING_DATA.logos.map((logo, idx) => (
            <div
              key={idx}
              className="flex items-center justify-center font-extrabold text-lg sm:text-xl tracking-wider text-slate-400 hover:text-white transition-colors cursor-default"
            >
              {logo.label}
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
