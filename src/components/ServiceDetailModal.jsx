import React from 'react';
import { X, Clock, Calendar, CheckCircle2, Sparkles, Star, ShieldCheck } from 'lucide-react';
import { SPA_INFO } from '../data/spaData';

export default function ServiceDetailModal({ service, onClose, onBookService }) {
  if (!service) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-950/80 backdrop-blur-md animate-fadeIn">
      <div className="bg-[#FDFBF7] rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-[#C5A059]/40 relative text-stone-900">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-stone-900/60 hover:bg-stone-900 text-white flex items-center justify-center transition-colors"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Hero Header Image */}
        <div className="relative h-64 sm:h-72 w-full overflow-hidden rounded-t-3xl">
          <img
            src={service.image}
            alt={service.name}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-950/40 to-transparent"></div>
          
          <div className="absolute bottom-4 left-6 right-6 text-white space-y-2">
            <div className="flex items-center space-x-2">
              <span className="bg-[#C5A059] text-white text-xs font-semibold px-3 py-1 rounded-full uppercase tracking-wider">
                {service.category}
              </span>
              <span className="bg-stone-900/80 backdrop-blur-md text-amber-300 text-xs font-bold px-2.5 py-1 rounded-full flex items-center">
                <Star className="w-3.5 h-3.5 fill-amber-300 mr-1" />
                {service.rating} / 5.0
              </span>
            </div>

            <h3 className="text-2xl sm:text-3xl font-serif font-bold text-white leading-tight">
              {service.name}
            </h3>

            <div className="flex items-center space-x-4 text-sm text-stone-300">
              <span className="flex items-center">
                <Clock className="w-4 h-4 text-[#C5A059] mr-1" />
                {service.duration}
              </span>
              <span>•</span>
              <span className="text-xl font-bold text-amber-300">
                ₹{service.price.toLocaleString('en-IN')}
                {service.originalPrice && (
                  <span className="text-xs text-stone-400 line-through ml-2 font-normal">
                    ₹{service.originalPrice.toLocaleString('en-IN')}
                  </span>
                )}
              </span>
            </div>
          </div>
        </div>

        {/* Modal Body Content */}
        <div className="p-6 sm:p-8 space-y-6">
          
          {/* Overview */}
          <div>
            <h4 className="text-xs font-bold text-[#8C6827] uppercase tracking-widest mb-2 flex items-center">
              <Sparkles className="w-4 h-4 mr-1 text-[#C5A059]" />
              Treatment Overview
            </h4>
            <p className="text-stone-700 text-base leading-relaxed">
              {service.details || service.description}
            </p>
          </div>

          {/* Key Benefits */}
          {service.benefits && service.benefits.length > 0 && (
            <div className="bg-stone-100/70 rounded-2xl p-5 border border-stone-200 space-y-3">
              <h4 className="text-sm font-bold text-stone-900 uppercase tracking-wider">
                Key Benefits & Inclusions
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {service.benefits.map((benefit, idx) => (
                  <div key={idx} className="flex items-start space-x-2 text-xs sm:text-sm text-stone-700">
                    <CheckCircle2 className="w-4 h-4 text-[#C5A059] flex-shrink-0 mt-0.5" />
                    <span>{benefit}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Hygiene & 24/7 Guarantee */}
          <div className="flex items-center justify-between p-4 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-900">
            <div className="flex items-center space-x-2">
              <ShieldCheck className="w-5 h-5 text-[#8C6827] flex-shrink-0" />
              <span>Sanitized Private Suite • Single-Use Linen • Certified Therapist</span>
            </div>
            <span className="font-bold text-amber-800">24/7 Available</span>
          </div>

          {/* Actions */}
          <div className="pt-4 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-stone-200">
            <div className="text-center sm:text-left">
              <p className="text-xs text-stone-500">Total Investment</p>
              <p className="text-2xl font-serif font-bold text-[#8C6827]">
                ₹{service.price.toLocaleString('en-IN')}
                <span className="text-xs text-stone-500 font-sans font-normal ml-1">({service.duration})</span>
              </p>
            </div>

            <div className="w-full sm:w-auto flex items-center space-x-3">
              <button
                onClick={onClose}
                className="w-1/2 sm:w-auto px-5 py-3 rounded-full border border-stone-300 text-stone-700 font-semibold text-sm hover:bg-stone-100 transition-colors"
              >
                Close
              </button>
              <button
                onClick={() => {
                  onClose();
                  onBookService(service);
                }}
                className="w-1/2 sm:w-auto gold-gradient-bg text-white font-semibold px-7 py-3 rounded-full shadow-lg hover:shadow-xl transition-all flex items-center justify-center space-x-2 text-sm"
              >
                <Calendar className="w-4 h-4" />
                <span>Book This Therapy</span>
              </button>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
