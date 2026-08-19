import React from 'react';
import { SPA_INFO } from '../data/spaData';
import { MapPin, Phone, Clock, Mail, Navigation, Star, Sparkles, ExternalLink } from 'lucide-react';

export default function LocationSection() {
  const mapEmbedUrl = `https://maps.google.com/maps?q=Subharatri+University+Bagpat+Bypass+Ved+Vyas+Puri+Sector-3+Meerut+Uttar+Pradesh&t=&z=15&ie=UTF8&iwloc=&output=embed`;
  const directionsUrl = `https://www.google.com/maps/search/?api=1&query=Subharatri+University+Bagpat+Bypass+Ved+Vyas+Puri+Meerut`;

  return (
    <section id="contact" className="py-20 sm:py-28 bg-[#FDFBF7] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-[#C5A059]/15 text-[#8C6827] text-xs font-semibold uppercase tracking-widest">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Visit Us in Meerut</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-serif font-bold text-stone-900 leading-tight">
            Location & Contact Details
          </h2>
          <p className="text-stone-600 text-base sm:text-lg font-light max-w-2xl mx-auto">
            Conveniently situated opposite Subharatri University on Bagpat Bypass, Ved Vyas Puri, Meerut. Ample secure parking available 24/7.
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-transparent via-[#C5A059] to-transparent mx-auto"></div>
        </div>

        {/* Grid: Details Left, Embedded Google Map Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Contact Details Card */}
          <div className="lg:col-span-5 bg-white rounded-3xl p-8 sm:p-10 border border-stone-200 shadow-xl flex flex-col justify-between space-y-8">
            <div className="space-y-6">
              
              {/* Header Status */}
              <div className="flex items-center justify-between pb-6 border-b border-stone-100">
                <div className="flex items-center space-x-2">
                  <span className="w-3 h-3 rounded-full bg-emerald-500 animate-ping"></span>
                  <span className="text-xs font-bold text-emerald-700 uppercase tracking-wider">
                    🟢 Open Now (24 Hours)
                  </span>
                </div>
                <div className="flex items-center text-amber-500 text-xs font-bold bg-amber-50 px-3 py-1 rounded-full border border-amber-200">
                  <Star className="w-3.5 h-3.5 fill-amber-500 mr-1" />
                  4.8 / 5.0 (79 Reviews)
                </div>
              </div>

              {/* Address item */}
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 rounded-2xl bg-[#C5A059]/15 text-[#8C6827] flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-stone-900 uppercase tracking-wider">
                    Our Location Address
                  </h4>
                  <p className="text-stone-600 text-sm mt-1 leading-relaxed">
                    {SPA_INFO.address}
                  </p>
                  <p className="text-xs text-[#8C6827] font-semibold mt-1">
                    Landmark: {SPA_INFO.landmark}
                  </p>
                </div>
              </div>

              {/* Phone item */}
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 rounded-2xl bg-[#C5A059]/15 text-[#8C6827] flex items-center justify-center flex-shrink-0">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-stone-900 uppercase tracking-wider">
                    Direct Phone Line
                  </h4>
                  <a
                    href={`tel:${SPA_INFO.phone}`}
                    className="text-xl font-serif font-bold text-[#8C6827] hover:underline block mt-0.5"
                  >
                    {SPA_INFO.phone}
                  </a>
                  <p className="text-xs text-stone-500 mt-0.5">
                    Click to call immediately for inquiry or booking
                  </p>
                </div>
              </div>

              {/* Hours item */}
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 rounded-2xl bg-[#C5A059]/15 text-[#8C6827] flex items-center justify-center flex-shrink-0">
                  <Clock className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-stone-900 uppercase tracking-wider">
                    Operating Hours
                  </h4>
                  <p className="text-stone-700 text-sm font-semibold mt-1">
                    {SPA_INFO.hours}
                  </p>
                  <p className="text-xs text-stone-500">
                    Day & Night walk-ins & appointments welcome
                  </p>
                </div>
              </div>

            </div>

            {/* Directions Action */}
            <div className="pt-6 border-t border-stone-100">
              <a
                href={directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full gold-gradient-bg text-white font-semibold py-3.5 rounded-full shadow-lg hover:shadow-xl transition-all flex items-center justify-center space-x-2 text-sm"
              >
                <Navigation className="w-4 h-4" />
                <span>Get Driving Directions on Google Maps</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>

          </div>

          {/* Right Map Embed Box */}
          <div className="lg:col-span-7 bg-stone-900 rounded-3xl overflow-hidden shadow-2xl border border-stone-200 relative min-h-[420px]">
            <iframe
              title="Olivia Spa Meerut Google Map Location"
              src={mapEmbedUrl}
              className="w-full h-full min-h-[420px] border-0 filter saturate-90"
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>

            {/* Map Overlay Badge */}
            <div className="absolute top-4 left-4 bg-stone-950/90 text-white backdrop-blur-md p-4 rounded-2xl border border-[#C5A059]/40 shadow-xl max-w-xs">
              <div className="flex items-center space-x-2">
                <MapPin className="w-5 h-5 text-[#C5A059]" />
                <span className="font-serif font-bold text-sm">Olivia Spa Meerut</span>
              </div>
              <p className="text-xs text-stone-300 mt-1">
                Subharatri University, Bagpat Bypass, Ved Vyas Puri, Sector-3, Meerut
              </p>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
