import React, { useState } from 'react';
import { TESTIMONIALS } from '../data/spaData';
import { Star, Sparkles, Quote, ChevronLeft, ChevronRight, CheckCircle } from 'lucide-react';

export default function TestimonialsSection() {
  const [activeTab, setActiveTab] = useState(0);

  const nextTestimonial = () => {
    setActiveTab((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  const prevTestimonial = () => {
    setActiveTab((prev) => (prev === 0 ? TESTIMONIALS.length - 1 : prev - 1));
  };

  return (
    <section id="testimonials" className="py-20 sm:py-28 bg-[#FDFBF7] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-[#C5A059]/15 text-[#8C6827] text-xs font-semibold uppercase tracking-widest">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Verified Client Feedback</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-serif font-bold text-stone-900 leading-tight">
            Loved by 79+ Happy Clients in Meerut
          </h2>
          <p className="text-stone-600 text-base sm:text-lg font-light max-w-2xl mx-auto">
            Read real stories from our guests who experienced deep relaxation, pain relief, and skin renewal at Olivia Spa.
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-transparent via-[#C5A059] to-transparent mx-auto"></div>
        </div>

        {/* Overall Rating Scorecard + Carousel Container */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mb-16">
          
          {/* Left Rating Card */}
          <div className="lg:col-span-4 bg-gradient-to-br from-[#1C1917] to-stone-900 text-white rounded-3xl p-8 shadow-2xl border border-[#C5A059]/30 text-center space-y-4">
            <div className="w-16 h-16 rounded-full bg-[#C5A059]/20 flex items-center justify-center mx-auto text-[#C5A059]">
              <Star className="w-8 h-8 fill-[#C5A059]" />
            </div>

            <div>
              <p className="text-5xl font-serif font-bold text-amber-300">4.8</p>
              <div className="flex justify-center text-amber-400 my-2">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-amber-400" />
                ))}
              </div>
              <p className="text-xs text-stone-300 font-medium uppercase tracking-wider">
                Overall Google Client Rating
              </p>
            </div>

            <div className="pt-4 border-t border-stone-800 text-xs text-stone-400 space-y-1">
              <p className="font-semibold text-white">Based on 79 Google Reviews</p>
              <p>Top Rated Spa in Ved Vyas Puri, Meerut</p>
            </div>
          </div>

          {/* Right Featured Carousel Card */}
          <div className="lg:col-span-8 bg-white rounded-3xl p-8 sm:p-10 border border-stone-200 shadow-xl relative flex flex-col justify-between min-h-[320px]">
            <Quote className="w-12 h-12 text-[#C5A059]/20 absolute top-6 right-6" />

            <div className="space-y-4 relative z-10">
              {/* Star Rating */}
              <div className="flex items-center space-x-2">
                <div className="flex text-amber-400">
                  {[...Array(TESTIMONIALS[activeTab].rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400" />
                  ))}
                </div>
                <span className="text-xs font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 rounded-full flex items-center">
                  <CheckCircle className="w-3 h-3 mr-1" />
                  Verified Review
                </span>
              </div>

              {/* Service Tag */}
              <p className="text-xs font-bold text-[#8C6827] uppercase tracking-wider">
                Service Experience: {TESTIMONIALS[activeTab].service}
              </p>

              {/* Comment */}
              <p className="text-stone-700 text-base sm:text-lg italic leading-relaxed">
                "{TESTIMONIALS[activeTab].comment}"
              </p>
            </div>

            {/* Author details & Carousel controls */}
            <div className="pt-6 border-t border-stone-100 flex items-center justify-between mt-6">
              <div className="flex items-center space-x-3">
                <img
                  src={TESTIMONIALS[activeTab].avatar}
                  alt={TESTIMONIALS[activeTab].name}
                  className="w-12 h-12 rounded-full object-cover border-2 border-[#C5A059]"
                />
                <div>
                  <h4 className="font-bold text-stone-900 text-base">
                    {TESTIMONIALS[activeTab].name}
                  </h4>
                  <p className="text-xs text-stone-500">
                    {TESTIMONIALS[activeTab].location} • {TESTIMONIALS[activeTab].date}
                  </p>
                </div>
              </div>

              {/* Arrow controls */}
              <div className="flex items-center space-x-2">
                <button
                  onClick={prevTestimonial}
                  className="p-2.5 rounded-full bg-stone-100 text-stone-700 hover:bg-[#C5A059] hover:text-white transition-colors"
                  aria-label="Previous Review"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  onClick={nextTestimonial}
                  className="p-2.5 rounded-full bg-stone-100 text-stone-700 hover:bg-[#C5A059] hover:text-white transition-colors"
                  aria-label="Next Review"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>

          </div>

        </div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TESTIMONIALS.slice(0, 3).map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-2xl p-6 border border-stone-200 shadow-sm space-y-3"
            >
              <div className="flex items-center justify-between">
                <div className="flex text-amber-400">
                  {[...Array(item.rating)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-amber-400" />
                  ))}
                </div>
                <span className="text-[10px] text-stone-400">{item.date}</span>
              </div>
              <p className="text-xs text-stone-600 line-clamp-3 italic">"{item.comment}"</p>
              <div className="pt-2 border-t border-stone-100 flex items-center justify-between">
                <span className="text-xs font-bold text-stone-900">{item.name}</span>
                <span className="text-[10px] text-[#8C6827] bg-amber-50 px-2 py-0.5 rounded-md font-medium">
                  {item.service}
                </span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
