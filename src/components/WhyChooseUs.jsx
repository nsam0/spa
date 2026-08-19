import React from 'react';
import { WHY_CHOOSE_US } from '../data/spaData';
import { Clock, Award, ShieldCheck, Sparkles, HeartHandshake, BadgePercent } from 'lucide-react';

export default function WhyChooseUs() {
  const iconMap = {
    Clock: <Clock className="w-6 h-6 text-[#C5A059]" />,
    Award: <Award className="w-6 h-6 text-[#C5A059]" />,
    ShieldCheck: <ShieldCheck className="w-6 h-6 text-[#C5A059]" />,
    Sparkles: <Sparkles className="w-6 h-6 text-[#C5A059]" />,
    HeartHandshake: <HeartHandshake className="w-6 h-6 text-[#C5A059]" />,
    BadgePercent: <BadgePercent className="w-6 h-6 text-[#C5A059]" />,
  };

  return (
    <section id="why-us" className="py-20 sm:py-28 bg-[#1C1917] text-white relative overflow-hidden">
      {/* Subtle Gold Background Gradients */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-[#C5A059]/10 rounded-full blur-3xl -translate-y-1/2"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#5B6E5D]/10 rounded-full blur-3xl"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-[#C5A059]/20 text-[#C5A059] text-xs font-semibold uppercase tracking-widest border border-[#C5A059]/30">
            <Sparkles className="w-3.5 h-3.5" />
            <span>The Olivia Standard</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-serif font-bold text-white leading-tight">
            Why Discerning Clients Choose Olivia Spa
          </h2>
          <p className="text-stone-300 text-base sm:text-lg font-light max-w-2xl mx-auto">
            We hold ourselves to the highest standards of spa hospitality, therapist certification, and round-the-clock cleanliness in Meerut.
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-transparent via-[#C5A059] to-transparent mx-auto"></div>
        </div>

        {/* 6 Feature Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {WHY_CHOOSE_US.map((item, idx) => (
            <div
              key={idx}
              className="bg-stone-900/90 rounded-3xl p-8 border border-stone-800 hover:border-[#C5A059]/50 shadow-xl transition-all duration-300 group hover:-translate-y-1"
            >
              <div className="w-14 h-14 rounded-2xl bg-[#C5A059]/15 border border-[#C5A059]/30 flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-[#C5A059]/30 transition-all">
                {iconMap[item.icon]}
              </div>

              <h3 className="text-xl font-serif font-bold text-white mb-3 group-hover:text-[#C5A059] transition-colors">
                {item.title}
              </h3>

              <p className="text-stone-400 text-sm leading-relaxed font-light">
                {item.description}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
