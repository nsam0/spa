import React, { useState, useEffect } from 'react';
import { X, Calendar, Clock, User, Phone, Sparkles, CheckCircle2, MessageSquare, ShieldCheck } from 'lucide-react';
import { SERVICES, SPA_INFO } from '../data/spaData';

export default function BookingModal({ isOpen, onClose, selectedInitialService }) {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    service: '',
    date: new Date().toISOString().split('T')[0],
    timeSlot: '02:00 PM - Afternoon Session',
    therapistPref: 'No Preference',
    notes: '',
  });

  const [submitted, setSubmitted] = useState(false);
  const [bookingRef, setBookingRef] = useState('');

  useEffect(() => {
    if (selectedInitialService) {
      setFormData((prev) => ({
        ...prev,
        service: typeof selectedInitialService === 'string' ? selectedInitialService : selectedInitialService.name,
      }));
    } else if (!formData.service && SERVICES.length > 0) {
      setFormData((prev) => ({
        ...prev,
        service: SERVICES[0].name,
      }));
    }
  }, [selectedInitialService]);

  if (!isOpen) return null;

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

  const resetForm = () => {
    setSubmitted(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-950/85 backdrop-blur-md animate-fadeIn">
      <div className="bg-[#FDFBF7] rounded-3xl max-w-xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-[#C5A059]/40 relative text-stone-900">
        
        {/* Close Button */}
        <button
          onClick={resetForm}
          className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-stone-200 hover:bg-stone-300 text-stone-800 flex items-center justify-center transition-colors"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="p-6 sm:p-8 bg-gradient-to-r from-stone-900 to-stone-950 text-white rounded-t-3xl border-b border-[#C5A059]/30">
          <div className="inline-flex items-center space-x-2 text-xs text-[#C5A059] font-bold uppercase tracking-widest mb-1">
            <Sparkles className="w-3.5 h-3.5" />
            <span>24/7 Instant Appointment</span>
          </div>
          <h3 className="text-2xl sm:text-3xl font-serif font-bold text-white">
            Book Spa Therapy
          </h3>
          <p className="text-stone-300 text-xs mt-1">
            Olivia Spa Meerut • Open 24 Hours • Subharatri University Bypass
          </p>
        </div>

        {/* Modal Content */}
        <div className="p-6 sm:p-8">
          {!submitted ? (
            <form onSubmit={handleSubmit} className="space-y-4">
              
              {/* Full Name */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-stone-700 mb-1">
                  Full Name <span className="text-rose-500">*</span>
                </label>
                <div className="relative">
                  <input
                    type="text"
                    required
                    placeholder="Enter your full name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full pl-10 pr-4 py-3 rounded-xl bg-white border border-stone-300 text-stone-900 text-sm focus:outline-none focus:ring-2 focus:ring-[#C5A059]"
                  />
                  <User className="w-4 h-4 text-stone-400 absolute left-3.5 top-3.5" />
                </div>
              </div>

              {/* Phone Number */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-stone-700 mb-1">
                  Phone Number <span className="text-rose-500">*</span>
                </label>
                <div className="relative">
                  <input
                    type="tel"
                    required
                    placeholder="e.g. 9876543210"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full pl-10 pr-4 py-3 rounded-xl bg-white border border-stone-300 text-stone-900 text-sm focus:outline-none focus:ring-2 focus:ring-[#C5A059]"
                  />
                  <Phone className="w-4 h-4 text-stone-400 absolute left-3.5 top-3.5" />
                </div>
              </div>

              {/* Select Service */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-stone-700 mb-1">
                  Preferred Service / Package <span className="text-rose-500">*</span>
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
                  <optgroup label="Individual Spa Massages & Services">
                    {SERVICES.map((s) => (
                      <option key={s.id} value={s.name}>
                        {s.name} — ₹{s.price} ({s.duration})
                      </option>
                    ))}
                  </optgroup>
                </select>
              </div>

              {/* Date & Time Slot (2-column) */}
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
                    Time Slot (24/7 Flexible)
                  </label>
                  <select
                    value={formData.timeSlot}
                    onChange={(e) => setFormData({ ...formData, timeSlot: e.target.value })}
                    className="w-full px-3 py-3 rounded-xl bg-white border border-stone-300 text-stone-900 text-sm focus:outline-none focus:ring-2 focus:ring-[#C5A059]"
                  >
                    <option value="09:00 AM - Morning Session">09:00 AM - Morning</option>
                    <option value="12:00 PM - Afternoon Session">12:00 PM - Afternoon</option>
                    <option value="02:00 PM - Afternoon Session">02:00 PM - Afternoon</option>
                    <option value="05:00 PM - Evening Session">05:00 PM - Evening</option>
                    <option value="08:00 PM - Late Evening">08:00 PM - Late Evening</option>
                    <option value="11:00 PM - Midnight Session">11:00 PM - Midnight</option>
                    <option value="02:00 AM - Late Night Session">02:00 AM - Late Night (24/7)</option>
                  </select>
                </div>
              </div>

              {/* Therapist Preference */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-stone-700 mb-1">
                  Therapist Preference
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {['No Preference', 'Female Therapist', 'Male Therapist'].map((pref) => (
                    <button
                      key={pref}
                      type="button"
                      onClick={() => setFormData({ ...formData, therapistPref: pref })}
                      className={`py-2 px-2 text-xs rounded-lg font-medium border transition-colors ${
                        formData.therapistPref === pref
                          ? 'bg-[#C5A059] text-white border-[#C5A059]'
                          : 'bg-white text-stone-700 border-stone-300 hover:bg-stone-100'
                      }`}
                    >
                      {pref}
                    </button>
                  ))}
                </div>
              </div>

              {/* Notes */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-stone-700 mb-1">
                  Special Notes / Pressure Preference
                </label>
                <textarea
                  rows="2"
                  placeholder="Mention muscle tension areas or specific requests..."
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl bg-white border border-stone-300 text-stone-900 text-sm focus:outline-none focus:ring-2 focus:ring-[#C5A059]"
                ></textarea>
              </div>

              {/* Security Hygiene Note */}
              <div className="flex items-center space-x-2 text-[11px] text-stone-500 bg-stone-100 p-3 rounded-lg border border-stone-200">
                <ShieldCheck className="w-4 h-4 text-[#8C6827] flex-shrink-0" />
                <span>100% Sanitized Private Suite • Zero prepayment required • Pay at reception</span>
              </div>

              {/* Submit CTA */}
              <button
                type="submit"
                className="w-full gold-gradient-bg text-white font-semibold py-4 rounded-xl shadow-lg hover:shadow-xl transition-all text-base flex items-center justify-center space-x-2"
              >
                <Calendar className="w-5 h-5" />
                <span>Confirm Appointment</span>
              </button>

            </form>
          ) : (
            /* Confirmation State UI */
            <div className="text-center py-6 space-y-6">
              <div className="w-20 h-20 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto shadow-inner animate-bounce">
                <CheckCircle2 className="w-12 h-12" />
              </div>

              <div className="space-y-2">
                <span className="bg-amber-100 text-[#8C6827] text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                  Appointment Requested
                </span>
                <h4 className="text-2xl font-serif font-bold text-stone-900">
                  Thank You, {formData.name}!
                </h4>
                <p className="text-xs text-stone-500">
                  Booking Reference: <strong className="text-stone-900 font-mono text-sm">{bookingRef}</strong>
                </p>
              </div>

              {/* Booking Summary Box */}
              <div className="bg-stone-100 p-5 rounded-2xl border border-stone-200 text-left text-xs space-y-2.5">
                <div className="flex justify-between">
                  <span className="text-stone-500">Service:</span>
                  <span className="font-bold text-stone-900">{formData.service}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-stone-500">Date & Time:</span>
                  <span className="font-semibold text-stone-900">{formData.date} ({formData.timeSlot})</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-stone-500">Therapist Pref:</span>
                  <span className="font-semibold text-stone-900">{formData.therapistPref}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-stone-500">Location:</span>
                  <span className="font-semibold text-stone-900">Subharatri Univ. Bypass, Meerut</span>
                </div>
              </div>

              <p className="text-xs text-stone-600">
                Our front desk receptionist will contact you on <strong>{formData.phone}</strong> shortly to confirm your room assignment.
              </p>

              {/* Direct WhatsApp Action */}
              <div className="space-y-3 pt-2">
                <button
                  onClick={handleWhatsAppSend}
                  className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-3.5 rounded-xl shadow-lg transition-all flex items-center justify-center space-x-2 text-sm"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>Send Confirmation on WhatsApp</span>
                </button>

                <button
                  onClick={resetForm}
                  className="w-full py-2.5 text-stone-600 font-medium text-xs hover:text-stone-900"
                >
                  Done & Close Window
                </button>
              </div>

            </div>
          )}
        </div>

      </div>
    </div>
  );
}
