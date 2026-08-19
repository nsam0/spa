import React from 'react';
import { Clock, Award, Sparkles, Shield, CheckCircle2, HeartHandshake, Leaf, Flame } from 'lucide-react';
import { HIGHLIGHT_STATS } from '../data/spaData';

export default function AboutUs() {
  return (
    <section id="about" className="py-20 sm:py-28 bg-[#FDFBF7] relative overflow-hidden">
      {/* Decorative Warm Background Blobs */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#C5A059]/5 rounded-full blur-3xl -z-0"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#5B6E5D]/5 rounded-full blur-3xl -z-0"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-[#C5A059]/15 text-[#8C6827] text-xs font-semibold uppercase tracking-widest">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Welcome to Olivia Spa</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-serif font-bold text-stone-900 leading-tight">
            Meerut’s Premier Sanctuary for Mind, Body & Soul
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-transparent via-[#C5A059] to-transparent mx-auto"></div>
        </div>

        {/* Grid Container */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Visual Showcase Card */}
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white">
              <img
                src="https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&q=80&w=1000"
                alt="Olivia Spa Meerut Interior"
                className="w-full h-[480px] object-cover hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-stone-950/80 via-transparent to-transparent"></div>
              
              {/* Floating Badge overlay */}
              <div className="absolute bottom-6 left-6 right-6 p-4 rounded-2xl bg-white/90 backdrop-blur-md border border-amber-100 shadow-xl">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="w-12 h-12 rounded-xl bg-[#C5A059] flex items-center justify-center text-white font-bold text-xl">
                      4.8★
                    </div>
                    <div>
                      <p className="text-sm font-bold text-stone-900">Rated 4.8 out of 5</p>
                      <p className="text-xs text-stone-500">Based on 79 Google Client Reviews</p>
                    </div>
                  </div>
                  <span className="text-xs font-bold text-emerald-700 bg-emerald-100 px-2.5 py-1 rounded-full">
                    Verified
                  </span>
                </div>
              </div>
            </div>

            {/* Accent Small Overlay Card */}
            <div className="hidden sm:flex absolute -top-6 -right-6 bg-[#1C1917] text-white p-5 rounded-2xl shadow-xl border border-[#C5A059]/40 space-x-3 items-center max-w-xs">
              <Clock className="w-8 h-8 text-[#C5A059] flex-shrink-0" />
              <div>
                <p className="text-xs text-stone-400 font-medium">Always Open</p>
                <p className="text-sm font-bold text-white">24/7 Round-the-Clock</p>
              </div>
            </div>
          </div>

          {/* Right Column: Brand Story Content */}
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-4 text-stone-600 text-base sm:text-lg leading-relaxed">
              <p className="font-medium text-stone-800 text-lg">
                Located conveniently at Ved Vyas Puri near Subharatri University Bypass, <strong className="text-[#8C6827]">Olivia Spa Meerut</strong> is crafted to be your ultimate haven of rest and physical restoration.
              </p>
              <p>
                We believe true wellness is not a luxury, but a necessity. Our state-of-the-art 24-hour facility is designed to offer a peaceful, soothing break from the noise of daily life. Whether you need an early morning therapy before work, an afternoon stress-buster, or late-night deep muscle relief, our doors are open around the clock.
              </p>
              <p>
                Every treatment at Olivia Spa is delivered by certified, highly trained therapists using 100% pure cold-pressed botanical oils, aromatic essential extracts, and dermatologically tested skincare products in climate-controlled private suites.
              </p>
            </div>

            {/* Highlight Badges List */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="flex items-start space-x-3 p-3 rounded-xl bg-stone-100/80 border border-stone-200">
                <CheckCircle2 className="w-5 h-5 text-[#C5A059] flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-sm font-bold text-stone-900">Private VIP Suites</h4>
                  <p className="text-xs text-stone-500">Fully sanitized, air-conditioned rooms with private showers.</p>
                </div>
              </div>

              <div className="flex items-start space-x-3 p-3 rounded-xl bg-stone-100/80 border border-stone-200">
                <CheckCircle2 className="w-5 h-5 text-[#C5A059] flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-sm font-bold text-stone-900">Certified Therapists</h4>
                  <p className="text-xs text-stone-500">Expert male and female practitioners trained in authentic rituals.</p>
                </div>
              </div>

              <div className="flex items-start space-x-3 p-3 rounded-xl bg-stone-100/80 border border-stone-200">
                <CheckCircle2 className="w-5 h-5 text-[#C5A059] flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-sm font-bold text-stone-900">100% Pure Organic Oils</h4>
                  <p className="text-xs text-stone-500">Natural carrier oils free from synthetic scents or parabens.</p>
                </div>
              </div>

              <div className="flex items-start space-x-3 p-3 rounded-xl bg-stone-100/80 border border-stone-200">
                <CheckCircle2 className="w-5 h-5 text-[#C5A059] flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-sm font-bold text-stone-900">Open 24 Hours</h4>
                  <p className="text-xs text-stone-500">Flexible booking and walk-in facility 24 hours a day.</p>
                </div>
              </div>
            </div>

            {/* Stats Row */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-6 border-t border-stone-200">
              {HIGHLIGHT_STATS.map((stat, idx) => (
                <div key={idx} className="text-center p-3 rounded-2xl bg-white shadow-sm border border-stone-100">
                  <p className="text-2xl sm:text-3xl font-serif font-bold text-[#8C6827]">{stat.value}</p>
                  <p className="text-xs font-bold text-stone-800 mt-1">{stat.label}</p>
                  <p className="text-[10px] text-stone-500">{stat.sub}</p>
                </div>
              ))}
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
