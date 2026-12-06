import React from 'react';
import { getAssetUrl } from '../utils/assets';
import { Reveal } from './Reveal';

const FamilySideBlock = ({ side, align = 'left' }) => {
  if (!side) return null;

  const isRightAlign = align === 'right';
  const alignClass = isRightAlign
    ? 'text-center sm:pr-10 md:pr-12 sm:text-right'
    : 'text-center sm:pl-10 md:pl-12 sm:text-left';

  return (
    <div className={`${alignClass} space-y-2.5 sm:space-y-3`}>
      <h3 className="font-display uppercase tracking-[0.14em] text-lg sm:text-xl text-[#414A39] font-normal">
        {side.heading}
      </h3>

      {side.name && (
        <p className="font-display text-lg sm:text-xl text-[#4C5A44] font-medium leading-snug">
          {side.name}
        </p>
      )}

      <div className="space-y-2 font-body font-light text-sm sm:text-base text-[#7B8271] leading-relaxed">
        {side.parents && <p>{side.parents}</p>}
        {side.siblings && <p className="whitespace-pre-line">{side.siblings}</p>}
        {side.address && <p className="whitespace-pre-line">{side.address}</p>}
      </div>
    </div>
  );
};

export const FamilySection = ({ data }) => {
  const family = data?.family || {};
  const groom = family.groom || {
    heading: 'Groom’s Family',
    name: 'Jerome George',
    parents: 'S/O Mr. George MJ & Mrs. Beena AM',
    siblings: 'Siblings: Jithin George',
    address: 'Muthukattil (H), Kadiyangadu, Kozhikode',
  };
  const bride = family.bride || {
    heading: 'Bride’s Family',
    name: 'Jomol Jonny',
    parents: 'D/O Mr. PM Jonny & Mrs. Judy Jonny',
    siblings: 'Siblings: Leethiya PJ (W/O Babu Joy)',
    address: 'Payyapilliy (H), Vypin, Ernakulam',
  };

  return (
    <section
      id="family-section"
      className="relative py-20 sm:py-24 px-5 sm:px-8 md:px-12 bg-[#F5F2EB] overflow-hidden"
    >
      <Reveal className="relative max-w-2xl mx-auto">
        <div className="text-center mb-14 sm:mb-16">
          <p className="font-body text-xs tracking-[0.4em] text-[#829274] uppercase mb-3">
            {family.subtitle || 'WITH LOVE & BLESSINGS'}
          </p>
          <h2 className="font-display text-3xl sm:text-4xl text-[#4C5A44] tracking-wide font-normal">
            {family.title || 'Our Families'}
          </h2>
          <div className="flex items-center justify-center gap-3 mt-5">
            <span className="h-px w-10 bg-[#A3894F]/60" />
            <span className="h-1.5 w-1.5 rotate-45 bg-[#A3894F]" />
            <span className="h-px w-10 bg-[#A3894F]/60" />
          </div>
        </div>

        <img
          src={getAssetUrl('/themes/majestic/branch.png')}
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute top-10 -right-8 -rotate-90 w-32 sm:w-36 md:w-44 md:-top-8 md:-right-12 opacity-85"
        />

        {/* Responsive Timeline: stacked cards on small mobile, staggered split timeline on sm+ */}
        <div className="relative max-w-2xl mx-auto py-2">
          <div
            className="hidden sm:block absolute left-1/2 top-0 bottom-0 -translate-x-1/2 w-px bg-[#D5D7C6]"
            aria-hidden="true"
          />

          {/* Groom's Family */}
          <div className="relative sm:grid sm:grid-cols-2 sm:items-center pb-12 sm:pb-16">
            <div className="hidden sm:block" />
            <div
              className="mx-auto mb-4 sm:mb-0 sm:absolute sm:left-1/2 sm:top-1/2 sm:-translate-x-1/2 sm:-translate-y-1/2 w-2 h-2 rotate-45 bg-[#A3894F] z-10"
              aria-hidden="true"
            />
            <FamilySideBlock side={groom} align="left" />
          </div>

          {/* Bride's Family */}
          <div className="relative sm:grid sm:grid-cols-2 sm:items-center pt-2">
            <div
              className="mx-auto mb-4 sm:mb-0 sm:absolute sm:left-1/2 sm:top-1/2 sm:-translate-x-1/2 sm:-translate-y-1/2 w-2 h-2 rotate-45 bg-[#A3894F] z-10"
              aria-hidden="true"
            />
            <FamilySideBlock side={bride} align="right" />
            <div className="hidden sm:block" />
          </div>
        </div>
      </Reveal>
    </section>
  );
};
