import React, { useState, useEffect } from 'react';
import { Phone, Calendar, Menu, X, Sparkles, Clock, MapPin, Star } from 'lucide-react';
import { SPA_INFO } from '../data/spaData';

export default function Navbar({ onOpenBooking }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#hero' },
    { name: 'About', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Pricing', href: '#pricing' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Why Us', href: '#why-us' },
    { name: 'Reviews', href: '#testimonials' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <>
      {/* Top Notification Bar */}
      <div className="bg-[#1C1917] text-[#EFEADF] text-xs py-2 px-4 border-b border-[#C5A059]/20 hidden sm:block">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center space-x-6">
            <span className="flex items-center text-[#C5A059] font-medium">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping mr-2"></span>
              🟢 Open 24 Hours (7 Days)
            </span>
            <span className="flex items-center text-stone-300">
              <MapPin className="w-3.5 h-3.5 text-[#C5A059] mr-1" />
              Subharatri University Bypass, Meerut
            </span>
          </div>
          <div className="flex items-center space-x-6">
            <span className="flex items-center text-stone-300">
              <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400 mr-1" />
              <strong className="text-white mr-1">4.8★</strong> (79 Google Reviews)
            </span>
            <a
              href={`tel:${SPA_INFO.phone}`}
              className="flex items-center text-[#C5A059] hover:text-white transition-colors font-medium"
            >
              <Phone className="w-3.5 h-3.5 mr-1" />
              {SPA_INFO.phone}
            </a>
          </div>
        </div>
      </div>

      {/* Main Sticky Navbar */}
      <nav
        className={`fixed top-0 sm:top-9 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'bg-[#FDFBF7]/95 backdrop-blur-md shadow-md py-3 border-b border-[#E5D9C3]/60'
            : 'bg-gradient-to-b from-[#1C1917]/80 via-[#1C1917]/40 to-transparent py-4 text-white'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Brand Logo */}
            <a href="#hero" className="flex items-center space-x-3 group">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#C5A059] to-[#9E7B3B] flex items-center justify-center text-white shadow-md group-hover:scale-105 transition-transform">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              <div className="flex flex-col">
                <span className={`font-serif text-2xl font-bold tracking-tight leading-none ${
                  isScrolled ? 'text-stone-900' : 'text-white'
                }`}>
                  OLIVIA <span className="text-[#C5A059]">SPA</span>
                </span>
                <span className={`text-[10px] tracking-widest uppercase font-medium mt-0.5 ${
                  isScrolled ? 'text-stone-500' : 'text-stone-300'
                }`}>
                  MEERUT • 24 HOURS
                </span>
              </div>
            </a>

            {/* Desktop Navigation Links */}
            <div className="hidden lg:flex items-center space-x-7">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className={`text-sm font-medium transition-colors hover:text-[#C5A059] ${
                    isScrolled ? 'text-stone-700' : 'text-stone-200'
                  }`}
                >
                  {link.name}
                </a>
              ))}
            </div>

            {/* Right Action CTAs */}
            <div className="hidden sm:flex items-center space-x-4">
              <a
                href={`tel:${SPA_INFO.phone}`}
                className={`flex items-center space-x-2 text-sm font-semibold px-4 py-2 rounded-full border transition-all ${
                  isScrolled
                    ? 'border-[#C5A059] text-[#8C6827] hover:bg-[#C5A059]/10'
                    : 'border-white/40 text-white hover:bg-white/10'
                }`}
              >
                <Phone className="w-4 h-4 text-[#C5A059]" />
                <span>Call Now</span>
              </a>

              <button
                onClick={() => onOpenBooking()}
                className="gold-gradient-bg text-white text-sm font-semibold px-5 py-2.5 rounded-full shadow-lg hover:shadow-xl hover:opacity-95 transition-all transform active:scale-95 flex items-center space-x-2"
              >
                <Calendar className="w-4 h-4" />
                <span>Book Appointment</span>
              </button>
            </div>

            {/* Mobile Menu Button */}
            <div className="lg:hidden flex items-center space-x-2">
              <button
                onClick={() => onOpenBooking()}
                className="gold-gradient-bg text-white text-xs font-semibold px-3 py-1.5 rounded-full sm:hidden"
              >
                Book
              </button>
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className={`p-2 rounded-lg transition-colors ${
                  isScrolled ? 'text-stone-800 hover:bg-stone-200/50' : 'text-white hover:bg-white/10'
                }`}
                aria-label="Toggle menu"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-40 lg:hidden bg-stone-950/80 backdrop-blur-sm transition-opacity">
          <div className="fixed inset-y-0 right-0 max-w-xs w-full bg-[#FDFBF7] shadow-2xl p-6 flex flex-col justify-between overflow-y-auto">
            <div>
              <div className="flex items-center justify-between pb-6 border-b border-stone-200">
                <div className="flex items-center space-x-2">
                  <div className="w-8 h-8 rounded-full bg-[#C5A059] flex items-center justify-center text-white">
                    <Sparkles className="w-4 h-4" />
                  </div>
                  <span className="font-serif text-xl font-bold text-stone-900">Olivia Spa</span>
                </div>
                <button
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-1 rounded-md text-stone-500 hover:text-stone-900"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              {/* Status Badge */}
              <div className="mt-4 p-3 rounded-lg bg-stone-100 border border-stone-200 flex items-center justify-between text-xs">
                <span className="text-emerald-700 font-semibold flex items-center">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 mr-2 animate-ping"></span>
                  Open 24 Hours
                </span>
                <span className="text-amber-600 font-medium">★ 4.8 / 5</span>
              </div>

              {/* Navigation Links */}
              <div className="mt-6 flex flex-col space-y-3">
                {navLinks.map((link) => (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="text-base font-medium text-stone-800 hover:text-[#C5A059] py-2 border-b border-stone-100 flex items-center justify-between"
                  >
                    <span>{link.name}</span>
                    <span className="text-stone-400">→</span>
                  </a>
                ))}
              </div>
            </div>

            {/* Mobile Actions */}
            <div className="mt-8 space-y-3 pt-4 border-t border-stone-200">
              <a
                href={`tel:${SPA_INFO.phone}`}
                className="w-full py-3 px-4 rounded-xl border border-[#C5A059] text-[#8C6827] font-semibold text-center flex items-center justify-center space-x-2"
              >
                <Phone className="w-4 h-4 text-[#C5A059]" />
                <span>Call 076689 98299</span>
              </a>
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenBooking();
                }}
                className="w-full gold-gradient-bg text-white font-semibold py-3 px-4 rounded-xl text-center shadow-lg flex items-center justify-center space-x-2"
              >
                <Calendar className="w-4 h-4" />
                <span>Book Appointment</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
