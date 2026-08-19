import React, { useState } from 'react';
import { SPA_INFO } from '../data/spaData';
import { Sparkles, Phone, MapPin, Clock, Mail, MessageSquare, Send, Check } from 'lucide-react';

export default function Footer({ onOpenBooking }) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
    }
  };

  return (
    <footer className="bg-stone-950 text-white pt-20 pb-12 border-t border-stone-800 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Newsletter Banner Box */}
        <div className="mb-16 p-8 sm:p-10 rounded-3xl bg-gradient-to-r from-stone-900 via-stone-900 to-stone-950 border border-[#C5A059]/40 shadow-2xl relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="space-y-2 max-w-xl text-center md:text-left">
            <span className="text-xs font-bold uppercase tracking-widest text-[#C5A059] bg-[#C5A059]/20 px-3 py-1 rounded-full">
              Exclusive VIP Offer
            </span>
            <h3 className="text-2xl sm:text-3xl font-serif font-bold text-white">
              Get 10% Off Your First Spa Ritual
            </h3>
            <p className="text-stone-300 text-xs sm:text-sm font-light">
              Subscribe to our monthly VIP newsletter for seasonal wellness tips and exclusive discounts.
            </p>
          </div>

          <div className="w-full md:w-auto">
            {!subscribed ? (
              <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-2 w-full max-w-md">
                <input
                  type="email"
                  required
                  placeholder="Enter your email address..."
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="px-4 py-3 rounded-full bg-stone-800 border border-stone-700 text-white text-sm focus:outline-none focus:ring-2 focus:ring-[#C5A059] min-w-[240px]"
                />
                <button
                  type="submit"
                  className="gold-gradient-bg text-white font-semibold px-6 py-3 rounded-full shadow-lg hover:opacity-95 transition-all text-sm flex items-center justify-center space-x-2"
                >
                  <span>Subscribe</span>
                  <Send className="w-4 h-4" />
                </button>
              </form>
            ) : (
              <div className="bg-emerald-950/80 border border-emerald-500/50 p-4 rounded-2xl text-emerald-200 text-xs flex items-center space-x-2">
                <Check className="w-5 h-5 text-emerald-400" />
                <span>Thank you! Code <strong>OLIVIA10</strong> has been applied to your first visit.</span>
              </div>
            )}
          </div>
        </div>

        {/* Main 4-Column Footer */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-16 border-b border-stone-800">
          
          {/* Column 1: Brand Info */}
          <div className="lg:col-span-4 space-y-4">
            <a href="#hero" className="flex items-center space-x-3 group">
              <div className="w-10 h-10 rounded-full bg-[#C5A059] flex items-center justify-center text-white font-bold">
                <Sparkles className="w-5 h-5" />
              </div>
              <span className="font-serif text-2xl font-bold tracking-tight text-white">
                OLIVIA <span className="text-[#C5A059]">SPA</span>
              </span>
            </a>

            <p className="text-stone-400 text-xs leading-relaxed font-light">
              Meerut’s premier 24-hour luxury spa & health club. Step into a world of serene tranquility, certified therapists, and deeply restorative therapeutic massages.
            </p>

            {/* Social Icons */}
            <div className="flex items-center space-x-3 pt-2">
              <a
                href={`https://wa.me/${SPA_INFO.whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-stone-900 border border-stone-800 hover:border-[#C5A059] hover:text-[#C5A059] flex items-center justify-center transition-colors text-stone-300"
                aria-label="WhatsApp"
              >
                <MessageSquare className="w-4 h-4" />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-stone-900 border border-stone-800 hover:border-[#C5A059] hover:text-[#C5A059] flex items-center justify-center transition-colors text-stone-300"
                aria-label="Instagram"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-stone-900 border border-stone-800 hover:border-[#C5A059] hover:text-[#C5A059] flex items-center justify-center transition-colors text-stone-300"
                aria-label="Facebook"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M9 8H6v4h3v12h5V12h3.642L18 8h-4V6.333C14 5.374 14.5 5 15.5 5H18V0h-3.808C10.592 0 9 1.583 9 4.615V8z"/></svg>
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#C5A059]">
              Quick Navigation
            </h4>
            <ul className="space-y-2 text-xs text-stone-400">
              <li><a href="#hero" className="hover:text-white transition-colors">Home</a></li>
              <li><a href="#about" className="hover:text-white transition-colors">About Us</a></li>
              <li><a href="#services" className="hover:text-white transition-colors">Service Menu</a></li>
              <li><a href="#pricing" className="hover:text-white transition-colors">Pricing Packages</a></li>
              <li><a href="#gallery" className="hover:text-white transition-colors">Visual Gallery</a></li>
              <li><a href="#testimonials" className="hover:text-white transition-colors">Client Reviews</a></li>
            </ul>
          </div>

          {/* Column 3: Spa Therapies */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#C5A059]">
              Popular Therapies
            </h4>
            <ul className="space-y-2 text-xs text-stone-400">
              <li><a href="#services" className="hover:text-white transition-colors">Swedish Massage (60 mins)</a></li>
              <li><a href="#services" className="hover:text-white transition-colors">Deep Tissue Massage (60 mins)</a></li>
              <li><a href="#services" className="hover:text-white transition-colors">Hot Stone Volcanic Ritual</a></li>
              <li><a href="#services" className="hover:text-white transition-colors">24K Royal Gold Facial</a></li>
              <li><a href="#services" className="hover:text-white transition-colors">Royal Couple's Suite Ritual</a></li>
              <li><a href="#services" className="hover:text-white transition-colors">Body Exfoliation & Steam</a></li>
            </ul>
          </div>

          {/* Column 4: Location Info */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#C5A059]">
              Visit Our Sanctuary
            </h4>
            <div className="space-y-2 text-xs text-stone-400">
              <p className="flex items-start">
                <MapPin className="w-4 h-4 text-[#C5A059] mr-2 flex-shrink-0 mt-0.5" />
                <span>{SPA_INFO.address}</span>
              </p>
              <p className="flex items-center">
                <Phone className="w-4 h-4 text-[#C5A059] mr-2 flex-shrink-0" />
                <a href={`tel:${SPA_INFO.phone}`} className="hover:text-white font-bold text-stone-200">
                  {SPA_INFO.phone}
                </a>
              </p>
              <p className="flex items-center text-emerald-400 font-semibold">
                <Clock className="w-4 h-4 mr-2 flex-shrink-0" />
                <span>Open 24 Hours (7 Days)</span>
              </p>
            </div>
          </div>

        </div>

        {/* Bottom Copyright Line */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-stone-500 space-y-3 sm:space-y-0">
          <p>© {new Date().getFullYear()} {SPA_INFO.name}. All rights reserved.</p>
          <div className="flex items-center space-x-6">
            <a href="#privacy" className="hover:text-stone-300">Privacy Policy</a>
            <a href="#terms" className="hover:text-stone-300">Terms of Service</a>
            <a href="#sitemap" className="hover:text-stone-300">Sitemap</a>
          </div>
        </div>

      </div>
    </footer>
  );
}
