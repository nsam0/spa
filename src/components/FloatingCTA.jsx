import React, { useState } from 'react';
import { SPA_INFO } from '../data/spaData';
import { MessageSquare, Phone, Calendar, X, Send, Sparkles } from 'lucide-react';

export default function FloatingCTA({ onOpenBooking }) {
  const [chatOpen, setChatOpen] = useState(false);
  const [userMsg, setUserMsg] = useState('');

  const sendWhatsAppMsg = (customMsg) => {
    const text = encodeURIComponent(customMsg || userMsg || "Hello Olivia Spa Meerut, I want to inquire about spa therapies and book an appointment.");
    window.open(`https://wa.me/${SPA_INFO.whatsappNumber}?text=${text}`, '_blank');
  };

  return (
    <>
      {/* Floating Desktop & Tablet WhatsApp Bubble (Bottom Right) */}
      <div className="fixed bottom-6 right-6 z-40 hidden sm:block">
        
        {/* Chat Popover Window */}
        {chatOpen && (
          <div className="mb-4 w-80 bg-white rounded-3xl shadow-2xl border border-stone-200 overflow-hidden animate-fadeIn text-stone-900">
            {/* Header */}
            <div className="p-4 bg-gradient-to-r from-emerald-700 to-emerald-800 text-white flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="relative">
                  <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center text-white font-bold text-lg">
                    OS
                  </div>
                  <span className="w-3 h-3 rounded-full bg-emerald-400 border-2 border-emerald-800 absolute bottom-0 right-0"></span>
                </div>
                <div>
                  <h4 className="font-bold text-sm leading-tight">Olivia Spa Reception</h4>
                  <p className="text-[10px] text-emerald-200">Online Now • Open 24/7</p>
                </div>
              </div>
              <button
                onClick={() => setChatOpen(false)}
                className="text-white/80 hover:text-white p-1 rounded-md"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Chat Body */}
            <div className="p-4 bg-[#F7F5F0] space-y-3 text-xs">
              <div className="bg-white p-3 rounded-2xl shadow-sm border border-stone-200 text-stone-800 max-w-[85%] rounded-tl-none">
                <p className="font-semibold text-[11px] text-emerald-700 mb-0.5">Olivia Spa Front Desk</p>
                <p>Hello! Welcome to Olivia Spa Meerut. How can we help you relax today?</p>
                <span className="text-[9px] text-stone-400 mt-1 block text-right">Just now</span>
              </div>

              {/* Preset quick message chips */}
              <div className="space-y-1 pt-1">
                <p className="text-[10px] font-bold text-stone-400 uppercase tracking-wider">Quick Inquiries:</p>
                <button
                  onClick={() => sendWhatsAppMsg("Hi! What are the rates for 60-min Body Massages?")}
                  className="w-full text-left p-2 rounded-xl bg-white hover:bg-emerald-50 text-stone-700 border border-stone-200 text-[11px] transition-colors"
                >
                  💆 Check Massage Rates
                </button>
                <button
                  onClick={() => sendWhatsAppMsg("Hi! Is a Couple's Suite available right now?")}
                  className="w-full text-left p-2 rounded-xl bg-white hover:bg-emerald-50 text-stone-700 border border-stone-200 text-[11px] transition-colors"
                >
                  👩‍❤️‍👨 Couple Suite Availability
                </button>
              </div>
            </div>

            {/* Input Footer */}
            <div className="p-3 bg-white border-t border-stone-200 flex items-center space-x-2">
              <input
                type="text"
                placeholder="Type your message..."
                value={userMsg}
                onChange={(e) => setUserMsg(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && sendWhatsAppMsg()}
                className="flex-1 px-3 py-2 rounded-full bg-stone-100 border border-stone-300 text-xs text-stone-900 focus:outline-none focus:ring-1 focus:ring-emerald-600"
              />
              <button
                onClick={() => sendWhatsAppMsg()}
                className="p-2 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white transition-colors"
              >
                <Send className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* WhatsApp Floating Toggle Trigger */}
        <button
          onClick={() => setChatOpen(!chatOpen)}
          className="w-14 h-14 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white shadow-2xl flex items-center justify-center transition-all duration-300 transform hover:scale-110 relative group"
          aria-label="Chat on WhatsApp"
        >
          <span className="w-3 h-3 rounded-full bg-emerald-400 animate-ping absolute top-0 right-0"></span>
          <MessageSquare className="w-7 h-7" />
        </button>
      </div>

      {/* Sticky Bottom Action Bar for Mobile Phones */}
      <div className="fixed bottom-0 left-0 right-0 z-40 sm:hidden bg-stone-950/95 backdrop-blur-md border-t border-[#C5A059]/30 p-2.5 flex items-center justify-around space-x-2 shadow-2xl">
        <a
          href={`tel:${SPA_INFO.phone}`}
          className="flex-1 py-2.5 rounded-xl border border-[#C5A059] text-[#C5A059] font-bold text-xs flex items-center justify-center space-x-1.5 active:bg-[#C5A059]/20"
        >
          <Phone className="w-3.5 h-3.5" />
          <span>Call</span>
        </a>

        <button
          onClick={() => sendWhatsAppMsg()}
          className="flex-1 py-2.5 rounded-xl bg-emerald-600 text-white font-bold text-xs flex items-center justify-center space-x-1.5 active:bg-emerald-700"
        >
          <MessageSquare className="w-3.5 h-3.5" />
          <span>WhatsApp</span>
        </button>

        <button
          onClick={onOpenBooking}
          className="flex-1 py-2.5 rounded-xl gold-gradient-bg text-white font-bold text-xs flex items-center justify-center space-x-1.5 active:opacity-90 shadow-lg"
        >
          <Calendar className="w-3.5 h-3.5" />
          <span>Book Now</span>
        </button>
      </div>
    </>
  );
}
