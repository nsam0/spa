import React, { useState } from 'react';
import { GALLERY_IMAGES } from '../data/spaData';
import { Sparkles, Maximize2, X, ChevronLeft, ChevronRight } from 'lucide-react';

export default function GallerySection() {
  const [activeFilter, setActiveFilter] = useState('All');
  const [activeLightboxIndex, setActiveLightboxIndex] = useState(null);

  const filters = ['All', 'Suites', 'Treatments', 'Ambience'];

  const filteredImages = GALLERY_IMAGES.filter(
    (img) => activeFilter === 'All' || img.category === activeFilter
  );

  const openLightbox = (idx) => {
    setActiveLightboxIndex(idx);
  };

  const closeLightbox = () => {
    setActiveLightboxIndex(null);
  };

  const nextImage = () => {
    if (activeLightboxIndex !== null) {
      setActiveLightboxIndex((prev) => (prev + 1) % filteredImages.length);
    }
  };

  const prevImage = () => {
    if (activeLightboxIndex !== null) {
      setActiveLightboxIndex((prev) =>
        prev === 0 ? filteredImages.length - 1 : prev - 1
      );
    }
  };

  return (
    <section id="gallery" className="py-20 sm:py-28 bg-[#F7F3EC] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-4">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-[#C5A059]/15 text-[#8C6827] text-xs font-semibold uppercase tracking-widest">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Visual Retreat</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-serif font-bold text-stone-900 leading-tight">
            Step Inside Olivia Spa Meerut
          </h2>
          <p className="text-stone-600 text-base sm:text-lg font-light max-w-2xl mx-auto">
            Take a glance into our tranquil private treatment suites, fragrant lounge areas, and calming hydrotherapy spaces.
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-transparent via-[#C5A059] to-transparent mx-auto"></div>
        </div>

        {/* Filter Buttons */}
        <div className="flex justify-center items-center space-x-2 sm:space-x-4 mb-12 flex-wrap gap-y-2">
          {filters.map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold transition-all duration-300 ${
                activeFilter === filter
                  ? 'gold-gradient-bg text-white shadow-lg'
                  : 'bg-white text-stone-700 hover:bg-stone-200 border border-stone-200'
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        {/* Grid Container */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredImages.map((img, idx) => (
            <div
              key={img.id}
              onClick={() => openLightbox(idx)}
              className="relative h-72 rounded-3xl overflow-hidden cursor-pointer group border border-stone-200 shadow-sm hover:shadow-xl transition-all duration-500"
            >
              <img
                src={img.image}
                alt={img.title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-stone-950/80 via-stone-950/20 to-transparent opacity-70 group-hover:opacity-90 transition-opacity"></div>
              
              {/* Zoom Icon Button */}
              <div className="absolute top-4 right-4 p-2.5 rounded-full bg-white/20 backdrop-blur-md text-white opacity-0 group-hover:opacity-100 transition-opacity transform group-hover:scale-105">
                <Maximize2 className="w-4 h-4" />
              </div>

              {/* Title Overlay */}
              <div className="absolute bottom-4 left-4 right-4 text-white space-y-1">
                <span className="text-[10px] uppercase font-bold tracking-wider text-[#C5A059] bg-stone-900/80 px-2 py-0.5 rounded-md">
                  {img.category}
                </span>
                <h3 className="font-serif font-bold text-lg text-white leading-tight">
                  {img.title}
                </h3>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Lightbox Modal */}
      {activeLightboxIndex !== null && (
        <div className="fixed inset-0 z-50 bg-stone-950/95 backdrop-blur-md flex items-center justify-center p-4">
          
          {/* Close Button */}
          <button
            onClick={closeLightbox}
            className="absolute top-6 right-6 z-50 p-3 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
          >
            <X className="w-6 h-6" />
          </button>

          {/* Prev Button */}
          <button
            onClick={prevImage}
            className="absolute left-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          {/* Next Button */}
          <button
            onClick={nextImage}
            className="absolute right-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          {/* Main Image Container */}
          <div className="max-w-4xl max-h-[85vh] w-full flex flex-col items-center justify-center">
            <img
              src={filteredImages[activeLightboxIndex].image}
              alt={filteredImages[activeLightboxIndex].title}
              className="max-h-[70vh] w-auto max-w-full rounded-2xl shadow-2xl object-contain border border-stone-800"
            />
            <div className="mt-4 text-center text-white space-y-1 max-w-lg">
              <span className="text-xs text-[#C5A059] font-bold uppercase tracking-widest">
                {filteredImages[activeLightboxIndex].category} • Image {activeLightboxIndex + 1} of {filteredImages.length}
              </span>
              <h3 className="text-xl font-serif font-bold">
                {filteredImages[activeLightboxIndex].title}
              </h3>
              <p className="text-xs text-stone-400 font-light">
                {filteredImages[activeLightboxIndex].description}
              </p>
            </div>
          </div>

        </div>
      )}
    </section>
  );
}
