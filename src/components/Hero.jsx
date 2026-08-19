import React from 'react';
import { Star, Phone, Calendar, Clock, ShieldCheck, Award, MapPin, ChevronDown } from 'lucide-react';
import { SPA_INFO } from '../data/spaData';

export default function Hero({ onOpenBooking }) {
  return (
    <section id="hero" className="relative min-h-screen flex flex-col justify-between pt-24 sm:pt-32 pb-12 overflow-hidden bg-stone-950 text-white">
      {/* Background Image Layer with Dark Luxury Gradient Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&q=80&w=2000"
          alt="Olivia Spa Meerut Luxury Ambience"
          className="w-full h-full object-cover object-center scale-105 filter brightness-90 animate-pulse-glow"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-stone-950/95 via-stone-950/80 to-stone-900/60"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-transparent to-stone-950/50"></div>
      </div>

      {/* Hero Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex-1 flex flex-col justify-center my-auto pt-8">
        <div className="max-w-3xl space-y-6">
          
          {/* Rating & Location Pill Badge */}
          <div className="inline-flex items-center space-x-3 bg-stone-900/80 backdrop-blur-md px-4 py-2 rounded-full border border-[#C5A059]/40 shadow-lg">
            <div className="flex items-center text-amber-400">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-amber-400" />
              ))}
            </div>
            <span className="text-sm font-semibold text-white">4.8 / 5</span>
            <span className="text-stone-400 text-xs">|</span>
            <span className="text-stone-300 text-xs font-medium">79 Verified Google Reviews</span>
          </div>

          {/* Headline */}
          <div className="space-y-2">
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-serif font-bold tracking-tight text-white leading-tight">
              Olivia <span className="gold-gradient-text">Spa</span> Meerut
            </h1>
            <p className="text-xl sm:text-2xl font-serif italic text-amber-200/90 font-medium">
              "{SPA_INFO.tagline}"
            </p>
          </div>

          {/* Subtext */}
          <p className="text-base sm:text-xl text-stone-300 font-light leading-relaxed max-w-2xl">
            Meerut’s premier 24-hour luxury spa & wellness retreat. Step into a world of serene tranquility, certified therapists, and deeply restorative therapeutic massages tailored for your mind and body.
          </p>

          {/* CTAs */}
          <div className="pt-4 flex flex-col sm:flex-row items-stretch sm:items-center space-y-3 sm:space-y-0 sm:space-x-4">
            <button
              onClick={() => onOpenBooking()}
              className="gold-gradient-bg gold-gradient-bg-hover text-white text-base font-semibold px-8 py-4 rounded-full shadow-2xl hover:shadow-amber-500/20 hover:scale-[1.02] transition-all duration-300 flex items-center justify-center space-x-3 group"
            >
              <Calendar className="w-5 h-5 text-amber-100 group-hover:rotate-12 transition-transform" />
              <span>Book Appointment</span>
            </button>

            <a
              href={`tel:${SPA_INFO.phone}`}
              className="px-8 py-4 rounded-full border-2 border-[#C5A059] text-white hover:bg-[#C5A059]/20 transition-all duration-300 font-semibold text-base flex items-center justify-center space-x-3 text-center"
            >
              <Phone className="w-5 h-5 text-[#C5A059]" />
              <span>Call 076689 98299</span>
            </a>
          </div>

          {/* Location Badge */}
          <div className="pt-2 flex items-center text-xs text-stone-400 space-x-2">
            <MapPin className="w-4 h-4 text-[#C5A059] flex-shrink-0" />
            <span>Ved Vyas Puri, Subharatri University Bypass, Meerut (24/7 Open)</span>
          </div>

        </div>
      </div>

      {/* Bottom Features Ribbon */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full mt-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-4 rounded-2xl bg-stone-900/80 backdrop-blur-md border border-[#C5A059]/30">
          
          <div className="flex items-center space-x-3 p-2">
            <div className="w-10 h-10 rounded-xl bg-[#C5A059]/20 flex items-center justify-center text-[#C5A059] flex-shrink-0">
              <Clock className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs font-bold text-white uppercase tracking-wider">Open 24 Hours</p>
              <p className="text-[11px] text-stone-400">7 Days a week</p>
            </div>
          </div>

          <div className="flex items-center space-x-3 p-2">
            <div className="w-10 h-10 rounded-xl bg-[#C5A059]/20 flex items-center justify-center text-[#C5A059] flex-shrink-0">
              <Award className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs font-bold text-white uppercase tracking-wider">Certified Staff</p>
              <p className="text-[11px] text-stone-400">Expert Therapists</p>
            </div>
          </div>

          <div className="flex items-center space-x-3 p-2">
            <div className="w-10 h-10 rounded-xl bg-[#C5A059]/20 flex items-center justify-center text-[#C5A059] flex-shrink-0">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs font-bold text-white uppercase tracking-wider">100% Sanitized</p>
              <p className="text-[11px] text-stone-400">Private Luxury Suites</p>
            </div>
          </div>

          <div className="flex items-center space-x-3 p-2">
            <div className="w-10 h-10 rounded-xl bg-[#C5A059]/20 flex items-center justify-center text-[#C5A059] flex-shrink-0">
              <Star className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs font-bold text-white uppercase tracking-wider">4.8★ Rated</p>
              <p className="text-[11px] text-stone-400">79+ Google Reviews</p>
            </div>
          </div>

        </div>
      </div>

      {/* Down Scroll Indicator */}
      <div className="relative z-10 flex justify-center mt-6">
        <a
          href="#about"
          className="text-stone-400 hover:text-[#C5A059] transition-colors p-2 animate-bounce"
          aria-label="Scroll to About Us"
        >
          <ChevronDown className="w-6 h-6" />
        </a>
      </div>
    </section>
  );
}
