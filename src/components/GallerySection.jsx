import React, { useState, useEffect } from 'react';
import { Maximize2, X, ChevronLeft, ChevronRight } from 'lucide-react';
import { GALLERY_ITEMS_CONFIG } from '../constants';
import { getAssetUrl } from '../utils/assets';
import { Reveal } from './Reveal';

export const GallerySection = ({ data }) => {
  const {
    galleryTitle = 'Moments in Time',
    gallerySubtitle = 'MEMORIES WOVEN IN LIGHT AND LOVE',
    photos = [],
    images = {},
  } = data;

  const [activeIdx, setActiveIdx] = useState(null);

  const galleryList =
    photos.length > 0
      ? photos.map((item) => ({
          ...item,
          src: getAssetUrl(item.src),
        }))
      : GALLERY_ITEMS_CONFIG.map((item) => ({
          ...item,
          src: getAssetUrl(images[item.key] || '/wedding/photos/photo1.jpg'),
        }));

  useEffect(() => {
    if (activeIdx === null) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setActiveIdx(null);
      if (e.key === 'ArrowLeft') {
        setActiveIdx((prev) => (prev > 0 ? prev - 1 : galleryList.length - 1));
      }
      if (e.key === 'ArrowRight') {
        setActiveIdx((prev) => (prev < galleryList.length - 1 ? prev + 1 : 0));
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeIdx, galleryList.length]);

  if (!galleryList.length) return null;

  const prevImage = (e) => {
    e.stopPropagation();
    setActiveIdx((prev) => (prev > 0 ? prev - 1 : galleryList.length - 1));
  };

  const nextImage = (e) => {
    e.stopPropagation();
    setActiveIdx((prev) => (prev < galleryList.length - 1 ? prev + 1 : 0));
  };

  return (
    <section
      id="gallery-section"
      className="relative overflow-hidden py-20 sm:py-24 px-5 sm:px-8 bg-[#F5F2EB]"
    >
      <img
        src={getAssetUrl('/themes/majestic/texture.jpg')}
        alt=""
        aria-hidden="true"
        className="absolute inset-0 w-full h-full object-cover -scale-y-100 opacity-50 pointer-events-none"
      />

      <Reveal className="relative max-w-5xl mx-auto">
        <div className="text-center mb-14">
          <p className="font-body text-xs tracking-[0.4em] uppercase text-[#829274] mb-3">
            {gallerySubtitle}
          </p>
          <h2 className="font-display text-3xl md:text-4xl text-[#4C5A44] tracking-wide">
            {galleryTitle}
          </h2>
          <div className="flex items-center justify-center gap-3 mt-5">
            <span className="h-px w-10 bg-[#A3894F]/60" />
            <span className="h-1.5 w-1.5 rotate-45 bg-[#A3894F]" />
            <span className="h-px w-10 bg-[#A3894F]/60" />
          </div>
        </div>

        {/* 3-Photo Balanced Editorial Row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-7">
          {galleryList.map((item, idx) => (
            <button
              key={item.key || idx}
              type="button"
              onClick={() => setActiveIdx(idx)}
              className="group text-left cursor-pointer border border-[#A3894F]/50 p-1.5 bg-[#F5F2EB]/75 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4C5A44] flex flex-col"
            >
              <div className="border border-[#D5D7C6] p-2.5 bg-[#F6F4ED]/50 flex-1 flex flex-col">
                <div className="relative aspect-[3/4] overflow-hidden bg-[#F1EEE5]">
                  <img
                    src={item.src}
                    alt={item.label}
                    className={`w-full h-full object-cover ${
                      item.objectClass || 'object-center'
                    } transition-transform duration-700 ease-out group-hover:scale-105`}
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/15 transition-colors duration-300 flex items-end justify-end p-3">
                    <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 w-8 h-8 rounded-full bg-[#F5F2EB]/90 text-[#4C5A44] flex items-center justify-center shadow-sm">
                      <Maximize2 size={14} />
                    </span>
                  </div>
                </div>

                <div className="pt-4 pb-2 text-center">
                  <h3 className="font-display text-lg text-[#414A39] tracking-wide">
                    {item.label}
                  </h3>
                  {item.subtitle && (
                    <p className="font-body text-[11px] font-light tracking-[0.22em] uppercase text-[#7B8271] mt-1">
                      {item.subtitle}
                    </p>
                  )}
                </div>
              </div>
            </button>
          ))}
        </div>

        <span className="mt-12 mx-auto block h-1.5 w-1.5 rotate-45 bg-[#A3894F]" />
      </Reveal>

      {/* Lightbox Modal */}
      {activeIdx !== null && galleryList[activeIdx] && (
        <div
          onClick={() => setActiveIdx(null)}
          className="fixed inset-0 z-[110] bg-black/90 backdrop-blur-sm flex items-center justify-center p-4 animate-fade-in"
          role="dialog"
          aria-modal="true"
          aria-label={galleryList[activeIdx].label}
        >
          <button
            type="button"
            onClick={() => setActiveIdx(null)}
            className="fixed top-5 right-5 p-2.5 rounded-full bg-white/10 hover:bg-white/25 text-white transition-colors cursor-pointer"
            aria-label="Close lightbox"
          >
            <X size={22} />
          </button>

          <button
            type="button"
            onClick={prevImage}
            className="fixed left-3 sm:left-6 p-3 rounded-full bg-white/10 hover:bg-white/25 text-white transition-colors cursor-pointer"
            aria-label="Previous photo"
          >
            <ChevronLeft size={22} />
          </button>

          <button
            type="button"
            onClick={nextImage}
            className="fixed right-3 sm:right-6 p-3 rounded-full bg-white/10 hover:bg-white/25 text-white transition-colors cursor-pointer"
            aria-label="Next photo"
          >
            <ChevronRight size={22} />
          </button>

          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-3xl max-h-[88vh] flex flex-col items-center"
          >
            <img
              src={galleryList[activeIdx].src}
              alt={galleryList[activeIdx].label}
              className="max-w-full max-h-[75vh] object-contain border border-[#A3894F]/40 shadow-2xl"
            />
            <div className="text-center mt-4 text-[#F6F4ED]">
              <h3 className="font-display text-xl tracking-wide">
                {galleryList[activeIdx].label}
              </h3>
              {galleryList[activeIdx].subtitle && (
                <p className="font-body text-xs tracking-[0.25em] uppercase text-[#A3894F] mt-1">
                  {galleryList[activeIdx].subtitle}
                </p>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
