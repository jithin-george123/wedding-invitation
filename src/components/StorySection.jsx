import React from 'react';
import { getAssetUrl } from '../utils/assets';
import { Reveal } from './Reveal';

export const StorySection = ({ data }) => {
  const {
    storyTitle = 'Our Love Story',
    storySubtitle = 'HOW IT ALL BEGAN',
    storyHeading = 'Two Hearts, One Beautiful Journey',
    storyParagraph1,
    storyParagraph2,
    storyQuote,
    images,
  } = data;

  const rawImage = images?.coupleStory || '/wedding/photos/photo1.jpg';
  const storyImage = getAssetUrl(rawImage);

  return (
    <section
      id="story-section"
      className="relative py-20 sm:py-24 px-5 sm:px-8 md:px-12 bg-[#F5F2EB] overflow-hidden"
    >
      <Reveal className="max-w-5xl mx-auto">
        <div className="text-center mb-14 sm:mb-16">
          <p className="font-body text-xs tracking-[0.4em] uppercase text-[#829274] mb-3">
            {storySubtitle}
          </p>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl text-[#4C5A44] tracking-wide font-normal">
            {storyTitle}
          </h2>
          <div className="flex items-center justify-center gap-3 mt-5">
            <span className="h-px w-10 bg-[#A3894F]/60" />
            <span className="h-1.5 w-1.5 rotate-45 bg-[#A3894F]" />
            <span className="h-px w-10 bg-[#A3894F]/60" />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-14 items-center">
          {/* Couple Portrait in Double-Bordered Arched Frame */}
          <div className="md:col-span-5 flex justify-center">
            <div className="group w-full max-w-sm border border-[#A3894F]/50 p-1.5 bg-[#F6F4ED]/80">
              <div className="border border-[#D5D7C6] p-2.5 bg-[#F1EEE5]">
                <div className="relative aspect-[3/4] overflow-hidden rounded-t-full bg-[#F1EEE5]">
                  <img
                    src={storyImage}
                    alt={`${data.groomName || 'Jerome'} & ${data.brideName || 'Jomol'}`}
                    className="w-full h-full object-cover object-[center_18%] transform group-hover:scale-105 transition-transform duration-700 ease-out block"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Story Narrative & Quote */}
          <div className="md:col-span-7 text-center md:text-left space-y-6">
            <h3 className="font-display text-xl sm:text-2xl text-[#414A39] tracking-wide">
              {storyHeading}
            </h3>

            {storyParagraph1 && (
              <p className="font-body font-light text-base sm:text-lg text-[#7B8271] leading-relaxed">
                {storyParagraph1}
              </p>
            )}

            {storyParagraph2 && (
              <p className="font-body font-light text-base sm:text-lg text-[#3A4034] leading-relaxed">
                {storyParagraph2}
              </p>
            )}

            {storyQuote && (
              <div className="pt-6 border-t border-[#D5D7C6]">
                <blockquote className="font-display text-xl sm:text-2xl text-[#4C5A44] italic font-normal tracking-wide">
                  {storyQuote}
                </blockquote>
              </div>
            )}
          </div>
        </div>
      </Reveal>
    </section>
  );
};
