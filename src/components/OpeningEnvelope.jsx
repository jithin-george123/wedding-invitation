import React, { useState, useRef, useEffect } from 'react';

export const OpeningEnvelope = ({ data, onOpen, musicRef }) => {
  const [ready, setReady] = useState(false);
  const [phase, setPhase] = useState('closed'); // 'closed' | 'opening' | 'opened'
  const openedRef = useRef(false);
  const timersRef = useRef([]);

  const groomName = data?.groomName || 'Jerome';
  const brideName = data?.brideName || 'Jomol';
  const dateText = data?.date || '30 December 2026';
  const groomInitial = groomName.charAt(0).toUpperCase();
  const brideInitial = brideName.charAt(0).toUpperCase();

  useEffect(() => {
    const raf = window.requestAnimationFrame(() => {
      setReady(true);
    });
    return () => {
      window.cancelAnimationFrame(raf);
      timersRef.current.forEach((id) => window.clearTimeout(id));
    };
  }, []);

  const handleOpen = () => {
    if (openedRef.current) return;
    openedRef.current = true;

    // Start music right when the envelope begins opening inside the tap gesture.
    musicRef?.current?.playFromStart?.();

    setPhase('opening');

    // Smooth overlapping choreography: seal dissolve -> flap unfold -> card glide -> cross-dissolve
    const t1 = window.setTimeout(() => {
      setPhase('opened');
      const t2 = window.setTimeout(() => {
        onOpen?.();
      }, 920);
      timersRef.current.push(t2);
    }, 1520);

    timersRef.current.push(t1);
  };

  return (
    <section
      className={`opening-screen ${ready ? 'is-ready' : ''} ${
        phase === 'opening' ? 'opening' : ''
      } ${phase === 'opened' ? 'opening opened' : ''}`}
      aria-label="Open wedding invitation"
    >
      <div className="opening-glow" aria-hidden="true" />

      <div className="opening-copy">
        <p className="opening-eyebrow">A WEDDING INVITATION</p>
        <p className="opening-names">
          {groomName}
          <i>&amp;</i>
          {brideName}
        </p>
      </div>

      <button
        type="button"
        className="envelope-wrap"
        onClick={handleOpen}
        aria-label={`Open ${groomName} and ${brideName}'s wedding invitation`}
      >
        <span className="envelope-stage" aria-hidden="true">
          <span className="envelope-shadow" />
          <span className="envelope-float-shell">
            <span className="envelope">
              <span className="envelope-paper" />

              {/* Inner Letter Card that glides up out of the open envelope */}
              <span className="envelope-letter">
                <span className="envelope-letter-inner">
                  <span className="envelope-letter-kicker">WE JOYFULLY INVITE YOU</span>
                  <span className="envelope-letter-names">
                    {groomName} &amp; {brideName}
                  </span>
                  <span className="envelope-letter-divider">
                    <i />
                    <b />
                    <i />
                  </span>
                  <span className="envelope-letter-date">{dateText}</span>
                </span>
              </span>

              <span className="envelope-flap" />
              <span className="envelope-left-fold" />
              <span className="envelope-right-fold" />
              <span className="envelope-bottom-fold" />
              <span className="envelope-emblem">
                <svg
                  viewBox="0 0 160 160"
                  className="w-full h-full"
                  role="img"
                  aria-hidden="true"
                >
                  <defs>
                    <radialGradient id="sealBg" cx="40%" cy="35%" r="65%">
                      <stop offset="0%" stopColor="#FBF8F1" />
                      <stop offset="65%" stopColor="#EFE7D6" />
                      <stop offset="100%" stopColor="#DFD2B8" />
                    </radialGradient>
                    <linearGradient id="goldTrim" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#C3A566" />
                      <stop offset="50%" stopColor="#A3894F" />
                      <stop offset="100%" stopColor="#7C6432" />
                    </linearGradient>
                  </defs>

                  <circle
                    cx="80"
                    cy="80"
                    r="72"
                    fill="url(#sealBg)"
                    stroke="url(#goldTrim)"
                    strokeWidth="2"
                  />
                  <circle
                    cx="80"
                    cy="80"
                    r="63"
                    fill="none"
                    stroke="#4C5A44"
                    strokeOpacity="0.35"
                    strokeWidth="1"
                  />
                  <circle
                    cx="80"
                    cy="80"
                    r="58"
                    fill="none"
                    stroke="url(#goldTrim)"
                    strokeOpacity="0.65"
                    strokeWidth="0.9"
                    strokeDasharray="2 3"
                  />

                  <path
                    d="M80 28 V42 M75 33 H85"
                    stroke="#A3894F"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                  />

                  <text
                    x="80"
                    y="90"
                    textAnchor="middle"
                    fill="#414A39"
                    fontFamily="Cinzel, Georgia, serif"
                    fontSize="26"
                    fontWeight="500"
                    letterSpacing="3"
                  >
                    {groomInitial} ♡ {brideInitial}
                  </text>

                  <path
                    d="M62 114 Q80 122 98 114"
                    fill="none"
                    stroke="#829274"
                    strokeWidth="1.2"
                    strokeLinecap="round"
                  />
                  <circle cx="80" cy="118" r="2" fill="#A3894F" />
                </svg>
              </span>
            </span>
          </span>
        </span>

        <span className="open-label">TAP TO OPEN</span>
        <span className="open-line" aria-hidden="true">
          <i />
          <b>♡</b>
          <i />
        </span>
      </button>
    </section>
  );
};
