import React, { useState } from 'react';
import { PRICING_TIERS, SERVICES } from '../data/spaData';
import { Check, Sparkles, Clock, Calendar, Search, Filter } from 'lucide-react';

export default function PricingSection({ onBookPackage, onBookService }) {
  const [tableSearch, setTableSearch] = useState('');
  const [tableCategory, setTableCategory] = useState('All');

  const categoriesList = ['All', 'Body Massages', 'Facials & Skin Care', 'Body Treatments', 'Salon Add-ons', 'Wellness Packages'];

  const filteredTableServices = SERVICES.filter((s) => {
    const matchCat = tableCategory === 'All' || s.category === tableCategory;
    const matchSearch = s.name.toLowerCase().includes(tableSearch.toLowerCase());
    return matchCat && matchSearch;
  });

  return (
    <section id="pricing" className="py-20 sm:py-28 bg-[#FDFBF7] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-[#C5A059]/15 text-[#8C6827] text-xs font-semibold uppercase tracking-widest">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Transparent Luxury Pricing</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-serif font-bold text-stone-900 leading-tight">
            Curated Spa Ritual Packages & Menu
          </h2>
          <p className="text-stone-600 text-base sm:text-lg font-light max-w-2xl mx-auto">
            Experience 5-star spa therapy at accessible pricing. No hidden fees, complimentary herbal refreshments with every treatment.
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-transparent via-[#C5A059] to-transparent mx-auto"></div>
        </div>

        {/* 3 Tier Package Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch mb-20">
          {PRICING_TIERS.map((tier, idx) => (
            <div
              key={idx}
              className={`bg-white rounded-3xl p-8 border ${tier.color} shadow-lg hover:shadow-2xl transition-all duration-300 flex flex-col justify-between relative ${
                tier.popular ? 'scale-105 z-10 border-2 shadow-amber-500/10' : ''
              }`}
            >
              {/* Badge */}
              {tier.badge && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 gold-gradient-bg text-white text-[11px] font-bold px-4 py-1.5 rounded-full uppercase tracking-wider shadow-md">
                  {tier.badge}
                </div>
              )}

              <div className="space-y-6">
                <div>
                  <h3 className="font-serif text-2xl font-bold text-stone-900">{tier.name}</h3>
                  <p className="text-xs text-stone-500 mt-1">{tier.tagline}</p>
                </div>

                {/* Price Display */}
                <div className="pb-6 border-b border-stone-100">
                  <div className="flex items-baseline space-x-2">
                    <span className="text-4xl sm:text-5xl font-serif font-bold text-[#8C6827]">
                      ₹{tier.price}
                    </span>
                    <span className="text-sm text-stone-400 line-through">₹{tier.originalPrice}</span>
                  </div>
                  <span className="inline-flex items-center text-xs font-semibold text-stone-600 mt-2 bg-stone-100 px-3 py-1 rounded-full">
                    <Clock className="w-3.5 h-3.5 text-[#C5A059] mr-1" />
                    {tier.duration} Total Ritual
                  </span>
                </div>

                {/* Features List */}
                <div className="space-y-3">
                  <p className="text-xs font-bold uppercase tracking-wider text-stone-400">What's Included:</p>
                  <ul className="space-y-2.5">
                    {tier.features.map((feature, fIdx) => (
                      <li key={fIdx} className="flex items-start text-sm text-stone-700 space-x-3">
                        <div className="w-5 h-5 rounded-full bg-[#C5A059]/15 flex items-center justify-center flex-shrink-0 mt-0.5">
                          <Check className="w-3.5 h-3.5 text-[#8C6827]" />
                        </div>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Action CTA */}
              <div className="pt-8">
                <button
                  onClick={() => onBookPackage(tier.name)}
                  className={`w-full py-3.5 rounded-full font-semibold text-sm transition-all duration-300 flex items-center justify-center space-x-2 ${
                    tier.popular
                      ? 'gold-gradient-bg text-white shadow-xl hover:opacity-95'
                      : 'bg-stone-900 text-white hover:bg-stone-800'
                  }`}
                >
                  <Calendar className="w-4 h-4" />
                  <span>{tier.ctaText}</span>
                </button>
              </div>

            </div>
          ))}
        </div>

        {/* Complete Service Price List Table */}
        <div className="bg-white rounded-3xl p-6 sm:p-10 border border-stone-200 shadow-lg space-y-6">
          
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 pb-6 border-b border-stone-200">
            <div>
              <h3 className="font-serif text-2xl font-bold text-stone-900">
                A La Carte Service Price Chart
              </h3>
              <p className="text-xs text-stone-500 mt-1">
                Browse our complete transparent pricelist for individual therapies & add-ons.
              </p>
            </div>

            {/* Controls */}
            <div className="flex flex-col sm:flex-row items-center gap-3 w-full md:w-auto">
              {/* Category selector */}
              <select
                value={tableCategory}
                onChange={(e) => setTableCategory(e.target.value)}
                className="w-full sm:w-auto px-4 py-2 rounded-full bg-stone-100 border border-stone-300 text-stone-800 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-[#C5A059]"
              >
                {categoriesList.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>

              {/* Quick filter search */}
              <div className="relative w-full sm:w-60">
                <input
                  type="text"
                  placeholder="Filter pricelist..."
                  value={tableSearch}
                  onChange={(e) => setTableSearch(e.target.value)}
                  className="w-full pl-9 pr-4 py-2 rounded-full bg-stone-100 border border-stone-300 text-stone-800 text-xs focus:outline-none focus:ring-2 focus:ring-[#C5A059]"
                />
                <Search className="w-3.5 h-3.5 text-stone-400 absolute left-3 top-2.5" />
              </div>
            </div>
          </div>

          {/* Table Container */}
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-stone-200 text-stone-400 text-[11px] uppercase tracking-wider font-bold">
                  <th className="py-3 px-4">Service Therapy Name</th>
                  <th className="py-3 px-4">Category</th>
                  <th className="py-3 px-4">Duration</th>
                  <th className="py-3 px-4 text-right">Standard Price</th>
                  <th className="py-3 px-4 text-center">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100 text-sm">
                {filteredTableServices.map((service) => (
                  <tr key={service.id} className="hover:bg-stone-50/80 transition-colors">
                    <td className="py-3.5 px-4 font-semibold text-stone-900">
                      {service.name}
                    </td>
                    <td className="py-3.5 px-4 text-xs text-stone-500">
                      <span className="bg-stone-100 text-stone-700 px-2.5 py-1 rounded-md">
                        {service.category}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-stone-600 text-xs font-medium">
                      {service.duration}
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      <span className="font-serif font-bold text-base text-[#8C6827]">
                        ₹{service.price.toLocaleString('en-IN')}
                      </span>
                      {service.originalPrice && (
                        <span className="text-xs text-stone-400 line-through ml-2">
                          ₹{service.originalPrice.toLocaleString('en-IN')}
                        </span>
                      )}
                    </td>
                    <td className="py-3.5 px-4 text-center">
                      <button
                        onClick={() => onBookService(service)}
                        className="gold-gradient-bg text-white text-xs font-semibold px-4 py-1.5 rounded-full shadow hover:opacity-90 transition-all"
                      >
                        Book Now
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

        </div>

      </div>
    </section>
  );
}
