import React, { useState, useEffect, useRef } from 'react';
import { Play, Pause } from 'lucide-react';

export const AutoscrollEngine = ({ initialEnabled = false, speed = 52 }) => {
  const [active, setActive] = useState(initialEnabled);
  const rafRef = useRef(null);

  useEffect(() => {
    if (!active) {
      if (rafRef.current) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
      return;
    }

    let lastTime = performance.now();
    let carry = 0;
    let resetting = false;

    const tick = (now) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      if (!resetting) {
        const currentScroll = window.pageYOffset || document.documentElement.scrollTop;
        const maxScroll = document.documentElement.scrollHeight - window.innerHeight;

        if (maxScroll > 20) {
          if (currentScroll >= maxScroll - 8) {
            resetting = true;
            setTimeout(() => {
              window.scrollTo({ top: 0, behavior: 'smooth' });
              setTimeout(() => {
                lastTime = performance.now();
                carry = 0;
                resetting = false;
              }, 1100);
            }, 900);
          } else {
            carry += speed * dt;
            const px = Math.floor(carry);
            if (px >= 1) {
              window.scrollBy(0, px);
              carry -= px;
            }
          }
        }
      }

      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);

    const handleStop = () => setActive(false);
    window.addEventListener('wheel', handleStop, { passive: true });
    window.addEventListener('touchmove', handleStop, { passive: true });

    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      window.removeEventListener('wheel', handleStop);
      window.removeEventListener('touchmove', handleStop);
    };
  }, [active, speed]);

  return (
    <button
      type="button"
      onClick={() => setActive(!active)}
      className={`fixed bottom-5 left-5 z-40 py-2 px-3.5 rounded-full border shadow-md backdrop-blur-md flex items-center gap-1.5 text-[11px] font-body font-medium tracking-[0.2em] uppercase transition-all duration-300 cursor-pointer ${
        active
          ? 'bg-[#4C5A44] text-[#F6F4ED] border-transparent'
          : 'bg-[#F5F2EB]/95 text-[#3A4034] border-[#D5D7C6] hover:border-[#4C5A44] hover:text-[#4C5A44]'
      }`}
      title={active ? 'Pause Autoscroll' : 'Start Autoscroll'}
    >
      {active ? <Pause size={12} className="fill-current" /> : <Play size={12} className="fill-current" />}
      <span>{active ? 'Autoscrolling' : 'Autoscroll'}</span>
    </button>
  );
};
