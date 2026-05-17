import React, { useState } from 'react';
import { Maximize2, X, ChevronLeft, ChevronRight } from 'lucide-react';
import { propertyData } from '../data/mockData';

export default function GallerySection({ lang, t }) {
  const [activeFilter, setActiveFilter] = useState('all');
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const filters = [
    { key: 'all', label: t.gallery.filters.all },
    { key: 'building', label: t.gallery.filters.building },
    { key: 'flats', label: t.gallery.filters.flats },
    { key: 'rooms', label: t.gallery.filters.rooms },
    { key: 'hall', label: t.gallery.filters.hall }
  ];

  const filteredItems = activeFilter === 'all'
    ? propertyData.gallery
    : propertyData.gallery.filter(item => item.category === activeFilter);

  const openLightbox = (index) => {
    setLightboxIndex(index);
  };

  const closeLightbox = () => {
    setLightboxIndex(null);
  };

  const prevImage = (e) => {
    e.stopPropagation();
    setLightboxIndex((prev) => (prev === 0 ? filteredItems.length - 1 : prev - 1));
  };

  const nextImage = (e) => {
    e.stopPropagation();
    setLightboxIndex((prev) => (prev === filteredItems.length - 1 ? 0 : prev + 1));
  };

  return (
    <section id="gallery" className="py-20 bg-gray-50/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight">
            {t.gallery.title}
          </h2>
          <p className="text-lg text-gray-500 font-semibold mt-4">
            {t.gallery.subtitle}
          </p>
          <div className="w-20 h-1 bg-blue-600 mx-auto mt-6 rounded-full"></div>
        </div>

        {/* Filter Pills */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {filters.map((filter) => (
            <button
              key={filter.key}
              onClick={() => setActiveFilter(filter.key)}
              className={`px-5 py-2.5 rounded-full text-sm font-bold transition-all hover:scale-105 duration-300 ${
                activeFilter === filter.key
                  ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/20'
                  : 'bg-white text-gray-600 border border-gray-200/80 hover:bg-gray-50 hover:border-gray-300'
              }`}
            >
              {filter.label}
            </button>
          ))}
        </div>

        {/* Image Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredItems.map((item, index) => (
            <div
              key={item.id}
              onClick={() => openLightbox(index)}
              className="group relative cursor-pointer overflow-hidden rounded-2xl border border-gray-100 shadow-md bg-white hover-lift aspect-[4/3]"
            >
              {/* Image */}
              <img
                src={item.url}
                alt={item.caption[lang]}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
              />

              {/* Hover Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-gray-950/80 via-gray-900/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-5 text-left">
                <div className="absolute top-4 right-4 bg-white/20 backdrop-blur-sm p-2 rounded-xl text-white opacity-0 group-hover:opacity-100 transition-opacity delay-100">
                  <Maximize2 className="w-4 h-4" />
                </div>
                <span className="text-xs font-bold text-blue-400 uppercase tracking-widest">
                  {item.category === 'building' ? t.gallery.filters.building : 
                   item.category === 'flats' ? t.gallery.filters.flats : 
                   item.category === 'rooms' ? t.gallery.filters.rooms : t.gallery.filters.hall}
                </span>
                <h4 className="text-sm font-bold text-white mt-1.5 line-clamp-2 leading-snug">
                  {item.caption[lang]}
                </h4>
              </div>
            </div>
          ))}
        </div>

        {/* Lightbox Modal */}
        {lightboxIndex !== null && (
          <div
            className="fixed inset-0 z-50 bg-black/95 backdrop-blur-sm flex items-center justify-center p-4 transition-all duration-300"
            onClick={closeLightbox}
          >
            {/* Close Button */}
            <button
              onClick={closeLightbox}
              className="absolute top-6 right-6 p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white transition-colors"
              aria-label="Close lightbox"
            >
              <X className="w-6 h-6" />
            </button>

            {/* Navigation Buttons */}
            <button
              onClick={prevImage}
              className="absolute left-6 p-3 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors select-none"
              aria-label="Previous image"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            <button
              onClick={nextImage}
              className="absolute right-6 p-3 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors select-none"
              aria-label="Next image"
            >
              <ChevronRight className="w-6 h-6" />
            </button>

            {/* Main Lightbox Frame */}
            <div
              className="relative max-w-4xl w-full flex flex-col items-center justify-center space-y-4"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="w-full max-h-[70vh] flex items-center justify-center overflow-hidden rounded-2xl bg-zinc-900 border border-white/10 shadow-2xl">
                <img
                  src={filteredItems[lightboxIndex].url}
                  alt={filteredItems[lightboxIndex].caption[lang]}
                  className="max-w-full max-h-[70vh] object-contain select-none animate-fadeIn"
                />
              </div>

              {/* Localized Caption */}
              <div className="text-center text-white max-w-xl">
                <span className="text-xs font-bold text-blue-400 uppercase tracking-widest">
                  {filteredItems[lightboxIndex].category.toUpperCase()}
                </span>
                <p className="text-base font-semibold mt-1">
                  {filteredItems[lightboxIndex].caption[lang]}
                </p>
              </div>
            </div>
          </div>
        )}

      </div>
    </section>
  );
}
