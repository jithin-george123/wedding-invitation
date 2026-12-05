import React, { useState } from 'react';
import { CalendarPlus, ExternalLink, MapPin, Navigation } from 'lucide-react';
import { getAssetUrl } from '../utils/assets';
import { Reveal } from './Reveal';

const OUTLINE_BTN_CLASS =
  'inline-flex h-[2.625rem] w-full cursor-pointer items-center justify-center whitespace-nowrap border border-[#4C5A44] bg-transparent px-4 font-body text-xs font-medium uppercase tracking-[0.22em] text-[#4C5A44] transition-colors duration-300 hover:bg-[#4C5A44] hover:text-[#F6F4ED] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4C5A44] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F5F2EB]';

const VenueCard = ({ venue, groomName, brideName }) => {
  const [mapProvider, setMapProvider] = useState('google');

  const handleAddToCalendar = () => {
    const title = `${groomName} & ${brideName} — ${venue.name}`;
    const location = `${venue.name}, ${venue.locality}`;
    const params = new URLSearchParams({
      action: 'TEMPLATE',
      text: title,
      location,
      details: venue.calendarDetails || '',
    });

    if (venue.calendarStart && venue.calendarEnd) {
      params.set('dates', `${venue.calendarStart}/${venue.calendarEnd}`);
    }

    window.open(`https://calendar.google.com/calendar/render?${params.toString()}`, '_blank', 'noopener');
  };

  return (
    <div className="border border-[#A3894F]/45 p-1.5 bg-[#F6F4ED]/70 flex flex-col">
      <div className="border border-[#D5D7C6] p-5 sm:p-7 flex-1 flex flex-col justify-between bg-[#F5F2EB]/70">
        <div>
          <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
            <span className="font-body text-[10px] uppercase tracking-[0.28em] text-[#A3894F] font-medium">
              {venue.tabLabel}
            </span>
            {venue.timeRange && (
              <span className="font-body text-[10px] uppercase tracking-[0.22em] text-[#829274]">
                {venue.timeRange}
              </span>
            )}
          </div>

          {/* Map Provider Switcher */}
          <div className="flex justify-center mb-4">
            <div className="inline-flex items-center bg-[#F5F2EB] border border-[#D5D7C6] p-0.5">
              <button
                type="button"
                onClick={() => setMapProvider('google')}
                className={`px-3 py-1 text-[9px] font-body uppercase tracking-[0.2em] cursor-pointer transition-colors ${
                  mapProvider === 'google'
                    ? 'bg-[#4C5A44] text-[#F6F4ED]'
                    : 'text-[#7B8271] hover:text-[#4C5A44]'
                }`}
              >
                Google Map
              </button>
              <button
                type="button"
                onClick={() => setMapProvider('osm')}
                className={`px-3 py-1 text-[9px] font-body uppercase tracking-[0.2em] cursor-pointer transition-colors ${
                  mapProvider === 'osm'
                    ? 'bg-[#4C5A44] text-[#F6F4ED]'
                    : 'text-[#7B8271] hover:text-[#4C5A44]'
                }`}
              >
                OpenMap
              </button>
            </div>
          </div>

          {/* Simple Clean Map Container */}
          <div className="border border-[#D5D7C6] rounded-xl overflow-hidden bg-[#F1EEE5] mb-6">
            <iframe
              key={`${venue.id}-${mapProvider}`}
              src={mapProvider === 'google' ? venue.googleEmbedUrl : venue.osmEmbedUrl}
              width="100%"
              height="280"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title={`${venue.name} Location`}
              className="w-full block"
            />
          </div>

          {/* Small Gold Diamond Divider */}
          <div className="flex items-center justify-center gap-2.5 mb-2">
            <span className="h-px w-8 bg-[#A3894F]/50" />
            <span className="h-1.5 w-1.5 rotate-45 bg-[#A3894F]" />
            <span className="h-px w-8 bg-[#A3894F]/50" />
          </div>

          {/* Venue Details */}
          <div className="text-center pb-6 pt-2">
            {venue.name && (
              <h3 className="font-display text-xl sm:text-2xl text-[#414A39] mb-2">
                {venue.name}
              </h3>
            )}
            {venue.when && (
              <p className="font-body text-xs font-light tracking-[0.28em] uppercase text-[#3A4034] mb-2">
                {venue.when}
              </p>
            )}
            {venue.streetAddress && (
              <p className="font-body font-light text-sm text-[#3A4034]">
                {venue.streetAddress}
              </p>
            )}
            {venue.locality && (
              <p className="font-body font-light text-sm text-[#7B8271] mt-0.5 flex items-center justify-center gap-1.5">
                <MapPin size={13} className="text-[#A3894F] shrink-0" />
                <span>{venue.locality}</span>
              </p>
            )}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="space-y-2.5 pt-4 border-t border-[#D5D7C6]/80">
          <a
            href={venue.directionsUrl || venue.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={OUTLINE_BTN_CLASS}
          >
            <Navigation className="w-3.5 h-3.5 mr-2" />
            Get Directions
          </a>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <button type="button" onClick={handleAddToCalendar} className={OUTLINE_BTN_CLASS}>
              <CalendarPlus className="w-3.5 h-3.5 mr-2" />
              Add to Calendar
            </button>
            <a
              href={venue.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={OUTLINE_BTN_CLASS}
            >
              <ExternalLink className="w-3.5 h-3.5 mr-2" />
              View Map
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export const WeddingDetailsSection = ({ data }) => {
  const {
    groomName = 'Jerome',
    brideName = 'Jomol',
    scheduleTitle = 'Wedding Day',
    scheduleSubtitle = 'Wednesday, 30 December 2026',
    events = [],
    venues = [],
  } = data;

  return (
    <section
      id="details-section"
      className="relative py-20 sm:py-24 px-5 sm:px-8 md:px-12 bg-[#F5F2EB] overflow-hidden"
    >
      <div id="events-section" className="absolute -top-16" />
      <div id="venue-section" className="absolute -top-16" />

      <img
        src={getAssetUrl('/themes/majestic/texture.jpg')}
        alt=""
        aria-hidden="true"
        className="absolute inset-0 w-full h-full object-cover opacity-45 pointer-events-none"
      />

      <div className="relative max-w-5xl mx-auto">
        {/* Wedding Day Schedule Arch */}
        {events.length > 0 && (
          <Reveal className="relative max-w-md mx-auto mb-20">
            <img
              src={getAssetUrl('/themes/majestic/flower-vase.png')}
              alt=""
              aria-hidden="true"
              className="absolute -right-6 sm:-right-8 -bottom-4 z-[5] w-28 sm:w-32 md:w-28 pointer-events-none opacity-95"
            />

            <div className="relative overflow-hidden rounded-t-full shadow-[0_24px_60px_-20px_rgba(58,64,52,0.35)]">
              <img
                src={getAssetUrl('/themes/majestic/bg.png')}
                alt=""
                aria-hidden="true"
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div aria-hidden="true" className="absolute inset-0 bg-black/30" />

              <div className="relative z-10 px-8 pt-24 pb-16 text-center">
                <p className="font-body text-xs tracking-[0.4em] uppercase text-[#F6F4ED]/75 mb-3">
                  {scheduleTitle}
                </p>
                <h2 className="font-display text-2xl sm:text-3xl md:text-4xl text-[#F6F4ED] tracking-wide mb-12">
                  {scheduleSubtitle}
                </h2>

                <div>
                  {events.map((evt, index) => (
                    <div key={evt.id || index} className="flex flex-col items-center">
                      {index > 0 && <span className="h-10 w-px bg-[#F6F4ED]/25 my-3" />}
                      {evt.time && (
                        <span className="font-body text-xs font-medium tracking-[0.3em] uppercase mb-2 text-[#EBD6A7] drop-shadow-[0_1px_2px_rgba(0,0,0,0.45)]">
                          {evt.time}
                        </span>
                      )}
                      <h3 className="font-display text-xl text-[#F6F4ED]">{evt.title}</h3>
                      {evt.description && (
                        <p className="whitespace-pre-line font-body font-light text-sm sm:text-base text-[#F6F4ED]/75 mt-1.5 max-w-64">
                          {evt.description}
                        </p>
                      )}
                    </div>
                  ))}
                </div>

                <span className="mt-12 mx-auto block h-1.5 w-1.5 rotate-45 bg-[#A3894F]" />
              </div>
            </div>
          </Reveal>
        )}

        {/* Dual Venue Maps Section */}
        {venues.length > 0 && (
          <Reveal delay={80}>
            <div className="text-center mb-12">
              <h2 className="font-display text-3xl md:text-4xl text-[#4C5A44] tracking-wide mb-3">
                The Venue
              </h2>
              <p className="font-body text-xs tracking-[0.4em] uppercase text-[#829274]">
                Where we&apos;ll celebrate our love
              </p>
              <div className="flex items-center justify-center gap-3 mt-5">
                <span className="h-px w-10 bg-[#A3894F]/60" />
                <span className="h-1.5 w-1.5 rotate-45 bg-[#A3894F]" />
                <span className="h-px w-10 bg-[#A3894F]/60" />
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
              {venues.map((venue) => (
                <VenueCard
                  key={venue.id}
                  venue={venue}
                  groomName={groomName}
                  brideName={brideName}
                />
              ))}
            </div>
          </Reveal>
        )}
      </div>
    </section>
  );
};
