import React, { useState } from 'react';
import { CATEGORIES, SERVICES } from '../data/spaData';
import { Clock, Star, Sparkles, ArrowRight, Eye, Calendar, Search } from 'lucide-react';
import ServiceDetailModal from './ServiceDetailModal';

export default function ServicesSection({ onBookService }) {
  const [activeCategory, setActiveCategory] = useState('All Services');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedServiceModal, setSelectedServiceModal] = useState(null);

  // Filter Services
  const filteredServices = SERVICES.filter((service) => {
    const matchesCategory =
      activeCategory === 'All Services' || service.category === activeCategory;
    const matchesSearch =
      service.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      service.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      service.category.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <section id="services" className="py-20 sm:py-28 bg-[#F7F3EC] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-4">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-[#C5A059]/15 text-[#8C6827] text-xs font-semibold uppercase tracking-widest">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Our Service Menu</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-serif font-bold text-stone-900 leading-tight">
            Curated Wellness & Spa Therapies
          </h2>
          <p className="text-stone-600 text-base sm:text-lg font-light max-w-2xl mx-auto">
            Choose from authentic holistic massages, luminous skin facials, detoxifying body wraps, and luxury pre-bridal packages available 24 hours.
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-transparent via-[#C5A059] to-transparent mx-auto"></div>
        </div>

        {/* Filter Controls Bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-12">
          
          {/* Category Tabs */}
          <div className="flex items-center overflow-x-auto pb-2 md:pb-0 max-w-full space-x-2 no-scrollbar w-full md:w-auto">
            {CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  onClick={() => setActiveCategory(category)}
                  className={`px-4 py-2.5 rounded-full text-xs sm:text-sm font-semibold transition-all duration-300 whitespace-nowrap flex-shrink-0 ${
                    isActive
                      ? 'gold-gradient-bg text-white shadow-lg shadow-[#C5A059]/20'
                      : 'bg-white text-stone-700 hover:bg-stone-200/80 border border-stone-200'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          {/* Search Box */}
          <div className="relative w-full md:w-72">
            <input
              type="text"
              placeholder="Search therapy or facial..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-full bg-white border border-stone-300 text-stone-800 text-sm focus:outline-none focus:ring-2 focus:ring-[#C5A059] focus:border-transparent transition-all shadow-sm"
            />
            <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-3.5" />
          </div>

        </div>

        {/* Services Grid */}
        {filteredServices.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredServices.map((service) => (
              <div
                key={service.id}
                className="bg-white rounded-3xl overflow-hidden border border-amber-100 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between group hover:-translate-y-1"
              >
                {/* Image & Badge Header */}
                <div className="relative h-56 overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-stone-950/70 via-transparent to-transparent"></div>
                  
                  {/* Category Tag */}
                  <span className="absolute top-4 left-4 bg-stone-950/80 backdrop-blur-md text-[#C5A059] text-[11px] font-bold px-3 py-1 rounded-full uppercase tracking-wider border border-[#C5A059]/30">
                    {service.category}
                  </span>

                  {/* Rating Tag */}
                  <span className="absolute top-4 right-4 bg-white/90 backdrop-blur-md text-stone-900 text-xs font-bold px-2.5 py-1 rounded-full flex items-center shadow-md">
                    <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500 mr-1" />
                    {service.rating}
                  </span>

                  {/* Price Tag Overlay at Bottom */}
                  <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between text-white">
                    <div>
                      <h3 className="font-serif text-xl font-bold text-white drop-shadow-md leading-snug">
                        {service.name}
                      </h3>
                      <div className="flex items-center space-x-2 text-xs text-stone-300 mt-0.5">
                        <Clock className="w-3.5 h-3.5 text-[#C5A059]" />
                        <span>{service.duration}</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Card Content Body */}
                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <p className="text-stone-600 text-sm leading-relaxed line-clamp-2">
                    {service.description}
                  </p>

                  {/* Highlights List */}
                  {service.benefits && service.benefits.length > 0 && (
                    <div className="space-y-1 pt-1">
                      {service.benefits.slice(0, 2).map((b, idx) => (
                        <p key={idx} className="text-xs text-stone-500 flex items-center">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#C5A059] mr-2"></span>
                          {b}
                        </p>
                      ))}
                    </div>
                  )}

                  {/* Card Action Footer */}
                  <div className="pt-4 border-t border-stone-100 flex items-center justify-between">
                    <div>
                      <p className="text-[10px] text-stone-400 font-semibold uppercase tracking-wider">Pricing</p>
                      <div className="flex items-baseline space-x-1.5">
                        <span className="text-xl font-serif font-bold text-[#8C6827]">
                          ₹{service.price.toLocaleString('en-IN')}
                        </span>
                        {service.originalPrice && (
                          <span className="text-xs text-stone-400 line-through">
                            ₹{service.originalPrice.toLocaleString('en-IN')}
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center space-x-2">
                      <button
                        onClick={() => setSelectedServiceModal(service)}
                        className="p-2.5 rounded-full bg-stone-100 text-stone-700 hover:bg-[#C5A059]/15 hover:text-[#8C6827] transition-colors"
                        title="Quick View Details"
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => onBookService(service)}
                        className="gold-gradient-bg text-white font-semibold text-xs px-4 py-2.5 rounded-full shadow-md hover:shadow-lg transition-all flex items-center space-x-1.5"
                      >
                        <Calendar className="w-3.5 h-3.5" />
                        <span>Book</span>
                      </button>
                    </div>
                  </div>
                </div>

              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-16 bg-white rounded-3xl border border-stone-200 p-8 space-y-4">
            <p className="text-lg font-bold text-stone-800">No spa services matched your search.</p>
            <p className="text-sm text-stone-500">Try adjusting your category selection or search keywords.</p>
            <button
              onClick={() => {
                setActiveCategory('All Services');
                setSearchQuery('');
              }}
              className="gold-gradient-bg text-white text-xs font-semibold px-6 py-2.5 rounded-full"
            >
              Reset Filters
            </button>
          </div>
        )}

      </div>

      {/* Modal for Service Details */}
      {selectedServiceModal && (
        <ServiceDetailModal
          service={selectedServiceModal}
          onClose={() => setSelectedServiceModal(null)}
          onBookService={onBookService}
        />
      )}
    </section>
  );
}
