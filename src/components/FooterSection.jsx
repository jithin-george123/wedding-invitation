import React from 'react';
import { getAssetUrl } from '../utils/assets';
import { Reveal } from './Reveal';

export const FooterSection = ({ data }) => {
  const groomName = data?.groomName || 'Jerome';
  const brideName = data?.brideName || 'Jomol';
  const footerQuote = data?.footerQuote?.trim() || 'BOUND BY DESTINY · BLESSED BY LOVE';

  return (
    <footer className="py-16 px-6 bg-[#4C5A44] relative overflow-hidden">
      <Reveal className="max-w-md mx-auto flex flex-col items-center text-center gap-5">
        <img
          src={getAssetUrl('/themes/majestic/lamp-2.png')}
          alt=""
          aria-hidden="true"
          className="w-24 opacity-90 mb-1"
        />

        <h3 className="flex flex-col items-center font-display text-3xl md:text-4xl text-[#F6F4ED] tracking-wide">
          <span>{groomName}</span>
          <span className="text-2xl text-[#EBD6A7] my-0.5">&amp;</span>
          <span>{brideName}</span>
        </h3>

        <div className="flex items-center gap-3">
          <span className="h-px w-10 bg-[#A3894F]/70" />
          <span className="h-1.5 w-1.5 rotate-45 bg-[#A3894F]" />
          <span className="h-px w-10 bg-[#A3894F]/70" />
        </div>

        <p className="text-xs font-body uppercase tracking-[0.25em] text-[#F6F4ED]/75">
          {footerQuote}
        </p>
      </Reveal>
    </footer>
  );
};
