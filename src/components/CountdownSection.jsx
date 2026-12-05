import React, { useState, useEffect } from 'react';
import { getAssetUrl } from '../utils/assets';
import { Reveal } from './Reveal';

export const CountdownSection = ({ data }) => {
  const targetIso = data?.dateIso || '2026-12-30T10:30:00';

  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    const update = () => {
      const diff = new Date(targetIso).getTime() - Date.now();
      if (diff > 0) {
        setTimeLeft({
          days: Math.floor(diff / 86400000),
          hours: Math.floor((diff / 3600000) % 24),
          minutes: Math.floor((diff / 60000) % 60),
          seconds: Math.floor((diff / 1000) % 60),
        });
      } else {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
      }
    };

    update();
    const timer = setInterval(update, 1000);
    return () => clearInterval(timer);
  }, [targetIso]);

  const pad = (val) => String(val).padStart(2, '0');

  const units = [
    { key: 'days', value: timeLeft.days, label: timeLeft.days === 1 ? 'DAY' : 'DAYS' },
    { key: 'hours', value: timeLeft.hours, label: timeLeft.hours === 1 ? 'HOUR' : 'HOURS' },
    { key: 'minutes', value: timeLeft.minutes, label: timeLeft.minutes === 1 ? 'MINUTE' : 'MINUTES' },
    { key: 'seconds', value: timeLeft.seconds, label: timeLeft.seconds === 1 ? 'SECOND' : 'SECONDS' },
  ];

  return (
    <section
      id="countdown-section"
      className="relative overflow-hidden py-16 sm:py-20 px-4 bg-[#F5F2EB]"
    >
      <img
        src={getAssetUrl('/themes/majestic/texture.jpg')}
        alt=""
        aria-hidden="true"
        className="absolute inset-0 w-full h-full object-cover -scale-y-100 opacity-50 pointer-events-none"
      />

      <Reveal className="relative max-w-sm sm:max-w-md mx-auto">
        <img
          src={getAssetUrl('/themes/majestic/branch.png')}
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-10 -right-8 -rotate-90 w-32 sm:w-36 md:w-40 md:-top-14 md:-right-14 opacity-90 z-10"
        />

        <div className="border border-[#A3894F]/50 p-1.5 bg-[#F5F2EB]/85 backdrop-blur-xs relative z-[1]">
          <div className="border border-[#D5D7C6] px-4 sm:px-6 py-10 sm:py-12 text-center">
            <h2 className="font-display text-3xl md:text-4xl text-[#4C5A44] tracking-wide mb-3">
              Countdown
            </h2>
            <p className="font-body text-[11px] sm:text-xs text-[#829274] tracking-[0.34em] uppercase mb-9">
              To the most special day of our lives
            </p>

            <div className="grid grid-cols-4">
              {units.map((u, idx) => (
                <div
                  key={u.key}
                  className={`flex flex-col items-center gap-2 py-1 ${
                    idx < units.length - 1 ? 'border-r border-[#D5D7C6]' : ''
                  }`}
                >
                  <span className="font-display text-2xl sm:text-3xl text-[#414A39] leading-none tabular-nums">
                    {pad(u.value)}
                  </span>
                  <span className="font-body text-[9px] text-[#7B8271] tracking-[0.2em] uppercase">
                    {u.label}
                  </span>
                </div>
              ))}
            </div>

            <span className="mt-9 mx-auto block h-1.5 w-1.5 rotate-45 bg-[#A3894F]" />
          </div>
        </div>
      </Reveal>
    </section>
  );
};
