import React, { useState } from 'react';
import { Calendar, Clock, User, Phone, Sparkles, CheckCircle2, MessageSquare, ShieldCheck, MapPin } from 'lucide-react';
import { SERVICES, SPA_INFO } from '../data/spaData';

export default function BookingSection() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    service: SERVICES[0]?.name || 'Swedish Massage',
    date: new Date().toISOString().split('T')[0],
    timeSlot: '02:00 PM - Afternoon Session',
    therapistPref: 'No Preference',
    notes: '',
  });

  const [submitted, setSubmitted] = useState(false);
  const [bookingRef, setBookingRef] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const refCode = 'OSM-' + Math.floor(100000 + Math.random() * 900000);
    setBookingRef(refCode);
    setSubmitted(true);
  };

  const handleWhatsAppSend = () => {
    const text = `Hello Olivia Spa Meerut,%0A%0AI would like to confirm my appointment booking:%0A- *Booking ID:* ${bookingRef}%0A- *Name:* ${formData.name}%0A- *Phone:* ${formData.phone}%0A- *Service:* ${formData.service}%0A- *Date:* ${formData.date}%0A- *Time Slot:* ${formData.timeSlot}%0A- *Therapist Preference:* ${formData.therapistPref}${formData.notes ? `%0A- *Notes:* ${formData.notes}` : ''}%0A%0APlease confirm availability. Thank you!`;
    window.open(`https://wa.me/${SPA_INFO.whatsappNumber}?text=${text}`, '_blank');
  };

  return (
    <section id="booking" className="py-20 sm:py-28 bg-[#1C1917] text-white relative overflow-hidden">
      {/* Background Accent Image */}
      <div className="absolute inset-0 opacity-15">
        <img
          src="https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&q=80&w=2000"
          alt="Spa ambience"
          className="w-full h-full object-cover"
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Description Column */}
          <div className="lg:col-span-5 space-y-6">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-[#C5A059]/20 text-[#C5A059] text-xs font-semibold uppercase tracking-widest border border-[#C5A059]/30">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Easy 24-Hour Reservation</span>
            </div>

            <h2 className="text-3xl sm:text-5xl font-serif font-bold text-white leading-tight">
              Book Your Sanctuary Session
            </h2>

            <p className="text-stone-300 text-base sm:text-lg font-light leading-relaxed">
              Reserve your private spa treatment in Meerut in under 60 seconds. Choose your preferred time, treatment, and therapist preference. No advance payment required.
            </p>

            {/* Quick Contact Card */}
            <div className="p-6 rounded-2xl bg-stone-900/90 border border-[#C5A059]/30 space-y-4 shadow-xl">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 rounded-full bg-[#C5A059]/20 text-[#C5A059] flex items-center justify-center font-bold text-xl">
                  📞
                </div>
                <div>
                  <p className="text-xs text-stone-400 font-medium">Prefer calling directly?</p>
                  <a
                    href={`tel:${SPA_INFO.phone}`}
                    className="text-xl font-serif font-bold text-amber-300 hover:underline"
                  >
                    076689 98299
                  </a>
                </div>
              </div>

              <div className="pt-3 border-t border-stone-800 flex items-center text-xs text-stone-400 space-x-2">
                <MapPin className="w-4 h-4 text-[#C5A059] flex-shrink-0" />
                <span>Ved Vyas Puri, Subharatri University Bypass, Meerut</span>
              </div>
            </div>
          </div>

          {/* Right Form Card */}
          <div className="lg:col-span-7 bg-[#FDFBF7] text-stone-900 rounded-3xl p-6 sm:p-10 shadow-2xl border border-[#C5A059]/50">
            {!submitted ? (
              <form onSubmit={handleSubmit} className="space-y-4">
                <h3 className="font-serif text-2xl font-bold text-stone-900 mb-2">
                  Instant Online Booking
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Name */}
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-stone-700 mb-1">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Your full name"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-white border border-stone-300 text-stone-900 text-sm focus:outline-none focus:ring-2 focus:ring-[#C5A059]"
                    />
                  </div>

                  {/* Phone */}
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-stone-700 mb-1">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="e.g. 076689 98299"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-white border border-stone-300 text-stone-900 text-sm focus:outline-none focus:ring-2 focus:ring-[#C5A059]"
                    />
                  </div>
                </div>

                {/* Service Dropdown */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-stone-700 mb-1">
                    Select Spa Service / Package *
                  </label>
                  <select
                    required
                    value={formData.service}
                    onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-white border border-stone-300 text-stone-900 text-sm focus:outline-none focus:ring-2 focus:ring-[#C5A059]"
                  >
                    <optgroup label="Wellness Packages">
                      <option value="Essential Package (₹1,499 - 60 mins)">Essential Package (₹1,499 - 60 mins)</option>
                      <option value="Signature Package (₹2,999 - 120 mins)">Signature Package (₹2,999 - 120 mins)</option>
                      <option value="Luxury Retreat Package (₹4,999 - 180 mins)">Luxury Retreat Package (₹4,999 - 180 mins)</option>
                    </optgroup>
                    <optgroup label="All Individual Therapies">
                      {SERVICES.map((s) => (
                        <option key={s.id} value={s.name}>
                          {s.name} — ₹{s.price} ({s.duration})
                        </option>
                      ))}
                    </optgroup>
                  </select>
                </div>

                {/* Date & Time Slot */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-stone-700 mb-1">
                      Preferred Date
                    </label>
                    <input
                      type="date"
                      required
                      value={formData.date}
                      onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-white border border-stone-300 text-stone-900 text-sm focus:outline-none focus:ring-2 focus:ring-[#C5A059]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-stone-700 mb-1">
                      Time Slot (Open 24/7)
                    </label>
                    <select
                      value={formData.timeSlot}
                      onChange={(e) => setFormData({ ...formData, timeSlot: e.target.value })}
                      className="w-full px-3 py-3 rounded-xl bg-white border border-stone-300 text-stone-900 text-sm focus:outline-none focus:ring-2 focus:ring-[#C5A059]"
                    >
                      <option value="09:00 AM - Morning">09:00 AM - Morning</option>
                      <option value="12:00 PM - Afternoon">12:00 PM - Afternoon</option>
                      <option value="03:00 PM - Afternoon">03:00 PM - Afternoon</option>
                      <option value="06:00 PM - Evening">06:00 PM - Evening</option>
                      <option value="09:00 PM - Night">09:00 PM - Night</option>
                      <option value="12:00 AM - Midnight">12:00 AM - Midnight</option>
                      <option value="03:00 AM - Late Night (24/7)">03:00 AM - Late Night (24/7)</option>
                    </select>
                  </div>
                </div>

                {/* Therapist Preference */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-stone-700 mb-1">
                    Therapist Preference
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    {['No Preference', 'Female Therapist', 'Male Therapist'].map((p) => (
                      <button
                        key={p}
                        type="button"
                        onClick={() => setFormData({ ...formData, therapistPref: p })}
                        className={`py-2 px-2 text-xs rounded-lg font-medium border transition-colors ${
                          formData.therapistPref === p
                            ? 'bg-[#C5A059] text-white border-[#C5A059]'
                            : 'bg-white text-stone-700 border-stone-300 hover:bg-stone-100'
                        }`}
                      >
                        {p}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  className="w-full gold-gradient-bg text-white font-semibold py-4 rounded-xl shadow-lg hover:shadow-xl transition-all text-base flex items-center justify-center space-x-2 mt-4"
                >
                  <Calendar className="w-5 h-5" />
                  <span>Book Appointment Now</span>
                </button>
              </form>
            ) : (
              <div className="text-center py-8 space-y-6">
                <div className="w-20 h-20 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto shadow-inner animate-bounce">
                  <CheckCircle2 className="w-12 h-12" />
                </div>

                <div className="space-y-2">
                  <h4 className="text-2xl font-serif font-bold text-stone-900">
                    Booking Request Received!
                  </h4>
                  <p className="text-xs text-stone-500">
                    Ref ID: <strong className="text-stone-900 font-mono text-sm">{bookingRef}</strong>
                  </p>
                </div>

                <div className="bg-stone-100 p-5 rounded-2xl border border-stone-200 text-left text-xs space-y-2">
                  <div className="flex justify-between">
                    <span className="text-stone-500">Client Name:</span>
                    <span className="font-bold text-stone-900">{formData.name}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-stone-500">Therapy:</span>
                    <span className="font-bold text-stone-900">{formData.service}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-stone-500">Date & Slot:</span>
                    <span className="font-semibold text-stone-900">{formData.date} ({formData.timeSlot})</span>
                  </div>
                </div>

                <button
                  onClick={handleWhatsAppSend}
                  className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-3.5 rounded-xl shadow-lg transition-all flex items-center justify-center space-x-2 text-sm"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>Send Confirmation on WhatsApp</span>
                </button>

                <button
                  onClick={() => setSubmitted(false)}
                  className="text-xs text-stone-500 underline"
                >
                  Book another session
                </button>
              </div>
            )}
          </div>

        </div>
      </div>
    </section>
  );
}
