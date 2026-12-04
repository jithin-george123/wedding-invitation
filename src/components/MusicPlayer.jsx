import React, { useState, useEffect, useRef } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { getAssetUrl } from '../utils/assets';

export const MusicPlayer = ({ data, musicRef }) => {
  const musicSrc = getAssetUrl(data?.musicUrl || '/music/love-story-violin.mp3');
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef(null);

  useEffect(() => {
    const audio = new Audio(musicSrc);
    audio.loop = true;
    audioRef.current = audio;

    if (musicRef) {
      musicRef.current = async () => {
        if (!audioRef.current) return;
        try {
          await audioRef.current.play();
          setIsPlaying(true);
        } catch {
          setIsPlaying(false);
        }
      };
    }

    return () => {
      audio.pause();
      audioRef.current = null;
      if (musicRef) musicRef.current = null;
    };
  }, [musicSrc, musicRef]);

  useEffect(() => {
    const handleVisibilityChange = () => {
      if (document.hidden && audioRef.current) {
        audioRef.current.pause();
        setIsPlaying(false);
      }
    };
    document.addEventListener('visibilitychange', handleVisibilityChange);
    return () => document.removeEventListener('visibilitychange', handleVisibilityChange);
  }, []);

  const togglePlay = async () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
      return;
    }

    try {
      await audio.play();
      setIsPlaying(true);
    } catch {
      setIsPlaying(false);
    }
  };

  return (
    <button
      type="button"
      onClick={togglePlay}
      className={`fixed bottom-5 right-5 z-50 w-12 h-12 rounded-full flex items-center justify-center shadow-lg transition-colors cursor-pointer border ${
        isPlaying
          ? 'bg-[#4C5A44] text-[#F6F4ED] border-[#A3894F]/60'
          : 'bg-[#7B8271] text-[#F5F2EB] border-[#D5D7C6]/40 hover:bg-[#4C5A44]'
      }`}
      aria-label={isPlaying ? 'Mute music' : 'Play music'}
      title={isPlaying ? 'Pause music' : 'Play music'}
    >
      {isPlaying ? <Volume2 size={20} /> : <VolumeX size={20} />}
    </button>
  );
};
