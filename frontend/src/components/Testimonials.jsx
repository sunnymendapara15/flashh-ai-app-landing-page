import React from 'react';
import { Star, CheckCircle, Quote } from 'lucide-react';
import { LANDING_DATA } from '../data/landingData';

export const Testimonials = () => {
  return (
    <section id="testimonials" className="py-24 bg-surface-100/30 border-y border-white/5 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-semibold mb-4">
            ❤️ Customer Love
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-4">
            Loved by operations leads, loved by <span className="text-gradient-brand">senior engineers</span>
          </h2>
          <p className="text-slate-400 text-base sm:text-lg">
            See how teams are saving hundreds of engineering hours every month with conversational automation.
          </p>
        </div>

        {/* Testimonial Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {LANDING_DATA.testimonials.map((t, idx) => (
            <div
              key={idx}
              className="glass-panel p-8 rounded-3xl border border-white/10 flex flex-col justify-between relative hover:border-indigo-500/30 transition-all"
            >
              <div>
                {/* Rating & Metric badge */}
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-1 text-amber-400">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400" />
                    ))}
                  </div>
                  <span className="text-xs font-bold text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-full border border-emerald-500/20">
                    {t.metric}
                  </span>
                </div>

                <p className="text-slate-200 text-sm sm:text-base leading-relaxed italic mb-8">
                  "{t.content}"
                </p>
              </div>

              <div className="flex items-center gap-3.5 pt-6 border-t border-white/5">
                <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-indigo-600 to-purple-600 flex items-center justify-center font-bold text-white text-sm">
                  {t.author.split(' ').map(n => n[0]).join('')}
                </div>
                <div>
                  <div className="font-bold text-white text-sm">{t.author}</div>
                  <div className="text-xs text-slate-400">{t.role} · {t.company}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
