import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { TypewriterText } from './TypewriterText';
import { getAssetUrl } from '../utils/assets';

const NAV_ITEMS = [
  { id: 'hero', label: 'Home' },
  { id: 'story-section', label: 'Our Story' },
  { id: 'family-section', label: 'Families' },
  { id: 'details-section', label: 'Events & Venues' },
  { id: 'gallery-section', label: 'Gallery' },
];

export const HeroSection = ({ data, startAnimation = true }) => {
  const {
    heroFirstLine = 'We joyfully invite you',
    heroSecondLine = 'to our wedding',
    groomName = 'Jerome',
    brideName = 'Jomol',
    date = '30 December 2026',
    heroVenueLine = 'St. Francis of Assisi Church Perambra',
  } = data;

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const scrollTo = (id) => {
    setMobileMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col justify-between overflow-hidden bg-[#F5F2EB]"
    >
      {/* Top Navigation Bar */}
      <nav
        aria-label="Primary navigation"
        className="w-full px-6 sm:px-8 md:px-12 pt-6 pb-2 flex items-center justify-between relative z-30"
      >
        <div className="w-16 hidden md:block" />

        {/* Desktop Center Navigation Links */}
        <div className="hidden md:flex items-center gap-7 lg:gap-10 mx-auto">
          {NAV_ITEMS.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => scrollTo(item.id)}
              className={`kayal-nav-link ${idx === 0 ? 'active font-medium text-[#4C5A44]' : ''}`}
            >
              {item.label}
            </button>
          ))}
        </div>

        {/* Mobile Brand + Hamburger Button */}
        <div className="flex md:hidden items-center justify-between w-full">
          <button
            type="button"
            onClick={() => scrollTo('hero')}
            className="font-display text-sm tracking-[0.22em] uppercase text-[#414A39] cursor-pointer"
          >
            {groomName} &amp; {brideName}
          </button>
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="p-2 border border-[#D5D7C6] bg-[#F6F4ED]/90 text-[#4C5A44] hover:border-[#4C5A44] transition-colors cursor-pointer"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>

        <div className="w-16 hidden md:block" />
      </nav>

      {/* Mobile Dropdown Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden absolute top-20 inset-x-4 z-40 border border-[#A3894F]/45 bg-[#F5F2EB]/98 backdrop-blur-md p-1.5 shadow-xl animate-fade-in">
          <div className="border border-[#D5D7C6] py-3 px-4 flex flex-col divide-y divide-[#D5D7C6]/60">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollTo(item.id)}
                className="py-3 text-center font-body text-xs uppercase tracking-[0.28em] text-[#3A4034] hover:text-[#4C5A44] transition-colors cursor-pointer"
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Main Hero Centerpiece */}
      <div className="max-w-4xl mx-auto text-center pt-6 sm:pt-10 pb-4 relative z-20 px-5">
        {/* Hanging Lamp Ornament from Reference Aesthetic */}
        <div className="w-14 sm:w-16 mx-auto mb-4 opacity-90">
          <img
            src={getAssetUrl('/themes/majestic/lamp-2.png')}
            alt=""
            aria-hidden="true"
            className="w-full h-auto object-contain origin-top animate-gentle-sway"
          />
        </div>

        {/* Invitation Lines */}
        <div className="space-y-1.5 mb-5">
          <p className="font-body text-[11px] sm:text-xs md:text-sm uppercase tracking-[0.38em] text-[#829274]">
            {heroFirstLine}
          </p>
          <p className="font-body text-[11px] sm:text-xs md:text-sm uppercase tracking-[0.38em] text-[#829274]">
            {heroSecondLine}
          </p>
        </div>

        {/* Couple Names */}
        <div className="my-3 flex flex-col items-center justify-center">
          <h1 className="font-display text-5xl sm:text-7xl md:text-[5rem] text-[#414A39] font-normal tracking-[0.04em] leading-tight">
            <TypewriterText text={groomName} delay={200} speed={75} active={startAnimation} />
          </h1>
          <span className="font-body italic text-xl sm:text-2xl md:text-3xl text-[#A3894F] my-1">
            and
          </span>
          <h2 className="font-display text-5xl sm:text-7xl md:text-[5rem] text-[#414A39] font-normal tracking-[0.04em] leading-tight">
            <TypewriterText text={brideName} delay={750} speed={75} active={startAnimation} />
          </h2>
        </div>

        {/* Antique Gold Diamond Divider */}
        <div className="flex items-center justify-center gap-4 my-5 sm:my-6">
          <span className="h-px w-14 sm:w-20 bg-[#A3894F]/70" />
          <span className="block h-1.5 w-1.5 rotate-45 bg-[#A3894F]" />
          <span className="h-px w-14 sm:w-20 bg-[#A3894F]/70" />
        </div>

        {/* Wedding Date & Venue */}
        <p className="font-body text-sm sm:text-lg md:text-xl font-light tracking-[0.22em] text-[#3A4034]">
          <TypewriterText text={date} delay={1250} speed={55} active={startAnimation} />
        </p>
        {heroVenueLine && (
          <p className="font-body text-[11px] sm:text-xs md:text-sm uppercase tracking-[0.28em] md:tracking-[0.38em] text-[#7B8271] mt-3">
            {heroVenueLine}
          </p>
        )}
      </div>

      {/* Christian Wedding Watercolor Artwork seamlessly blended into Linen Background */}
      <div className="relative w-full -mt-2 sm:-mt-6 overflow-hidden z-10">
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#F5F2EB]/25 to-transparent kayal-mist-animated pointer-events-none z-20" />
        <div className="absolute top-0 inset-x-0 h-16 sm:h-24 bg-gradient-to-b from-[#F5F2EB] via-[#F5F2EB]/65 to-transparent pointer-events-none z-20" />
        <div className="absolute bottom-0 inset-x-0 h-20 sm:h-32 bg-gradient-to-t from-[#F5F2EB] via-[#F5F2EB]/85 to-transparent pointer-events-none z-20" />

        <div
          className="w-full max-w-6xl mx-auto"
          style={{
            maskImage: 'linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%)',
            WebkitMaskImage: 'linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%)',
          }}
        >
          <img
            src={getAssetUrl('/kayal/hero_christian_wedding.jpg')}
            alt="Christian wedding watercolor illustration with bride, groom, and Kerala church beside calm water"
            className="w-full h-[270px] sm:h-[380px] md:h-[440px] object-cover object-center block mix-blend-multiply opacity-95"
            style={{
              maskImage: 'linear-gradient(to bottom, transparent 0%, black 18%, black 82%, transparent 100%)',
              WebkitMaskImage: 'linear-gradient(to bottom, transparent 0%, black 18%, black 82%, transparent 100%)',
            }}
          />
        </div>
      </div>
    </section>
  );
};
