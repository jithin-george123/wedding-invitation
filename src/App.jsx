import React, { useState, useEffect, useRef } from 'react';
import { DEFAULT_WEDDING_DATA } from './constants';
import { OpeningEnvelope } from './components/OpeningEnvelope';
import { HeroSection } from './components/HeroSection';
import { CountdownSection } from './components/CountdownSection';
import { StorySection } from './components/StorySection';
import { FamilySection } from './components/FamilySection';
import { WeddingDetailsSection } from './components/WeddingDetailsSection';
import { GallerySection } from './components/GallerySection';
import { FooterSection } from './components/FooterSection';
import { MusicPlayer } from './components/MusicPlayer';
import { AutoscrollEngine } from './components/AutoscrollEngine';
import { getAssetUrl } from './utils/assets';

export function App() {
  const searchParams = new URLSearchParams(window.location.search);
  const isAutoscroll = searchParams.get('autoscroll') === 'true';
  const isDirectPreview = searchParams.get('preview') === 'true';

  const [data, setData] = useState(DEFAULT_WEDDING_DATA);
  const [isOpened, setIsOpened] = useState(isDirectPreview);
  const musicTriggerRef = useRef(null);

  useEffect(() => {
    fetch('/api/load')
      .then((res) => (res.ok ? res.json() : null))
      .then((serverData) => {
        if (serverData && (serverData.groomName || serverData.date)) {
          setData({ ...DEFAULT_WEDDING_DATA, ...serverData });
        }
      })
      .catch(() => {});
  }, []);

  // Lock page scroll until the envelope opening finishes
  useEffect(() => {
    if (!isOpened) {
      document.documentElement.style.overflow = 'hidden';
      document.body.style.overflow = 'hidden';
    } else {
      document.documentElement.style.overflow = '';
      document.body.style.overflow = '';
    }
    return () => {
      document.documentElement.style.overflow = '';
      document.body.style.overflow = '';
    };
  }, [isOpened]);

  return (
    <div className="kayal-wedding-wrapper min-h-screen bg-[#F5F2EB] text-[#3A4034] font-body relative">
      {/* Interactive 3D Envelope Opening */}
      {!isOpened && (
        <OpeningEnvelope
          data={data}
          musicRef={musicTriggerRef}
          onOpen={() => {
            window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
            setIsOpened(true);
          }}
        />
      )}

      {/* Subtle linen texture overlay */}
      <img
        src={getAssetUrl('/themes/majestic/texture.jpg')}
        alt=""
        aria-hidden="true"
        className="kayal-paper-texture w-full h-full object-cover"
      />

      {/* Subtle corner floral heritage accent */}
      <img
        src={getAssetUrl('/kayal/jasmine_corner.png')}
        alt=""
        aria-hidden="true"
        className="kayal-corner-jasmine"
      />

      {/* Main Content Sections */}
      <main
        className={`relative z-10 transition-[opacity,transform] duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          isOpened
            ? 'opacity-100 translate-y-0'
            : 'opacity-0 translate-y-4 pointer-events-none'
        }`}
      >
        <HeroSection data={data} startAnimation={isOpened} />

        {data.sections?.countdown !== false && <CountdownSection data={data} />}

        {data.sections?.story !== false && <StorySection data={data} />}

        {data.sections?.family !== false && <FamilySection data={data} />}

        <WeddingDetailsSection data={data} />

        {data.sections?.gallery !== false && <GallerySection data={data} />}

        <FooterSection data={data} />
      </main>

      {/* Ambient Audio Player */}
      <MusicPlayer data={data} musicRef={musicTriggerRef} />

      {/* Autoscroll Feature */}
      {isOpened && <AutoscrollEngine initialEnabled={isAutoscroll} />}
    </div>
  );
}

export default App;
