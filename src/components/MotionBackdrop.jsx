import React, { useEffect, useRef, useState } from 'react';
import './MotionBackdrop.css';

const motionPreference = '(prefers-reduced-motion: reduce)';

export default function MotionBackdrop({ poster, video, label, eager = false }) {
  const container = useRef(null);
  const player = useRef(null);
  const [visible, setVisible] = useState(false);
  const [paused, setPaused] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [manualPlayback, setManualPlayback] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(() => window.matchMedia?.(motionPreference).matches ?? false);
  const loadVideo = visible && (!reducedMotion || manualPlayback);

  useEffect(() => {
    const preference = window.matchMedia?.(motionPreference);
    function updatePreference(event) {
      setReducedMotion(event.matches);
      setManualPlayback(false);
    }
    preference?.addEventListener?.('change', updatePreference);
    const observer = typeof IntersectionObserver === 'function'
      ? new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting))
      : null;
    if (observer) observer.observe(container.current);
    else setVisible(true);
    return () => {
      preference?.removeEventListener?.('change', updatePreference);
      observer?.disconnect();
    };
  }, []);

  useEffect(() => {
    const element = player.current;
    if (!element) return;
    if (loadVideo && !paused) {
      element.play().catch(() => setPlaying(false));
    } else {
      element.pause();
    }
  }, [loadVideo, paused]);

  function togglePlayback() {
    if (playing) {
      setPaused(true);
      return;
    }
    setManualPlayback(true);
    setPaused(false);
    if (loadVideo) player.current.play().catch(() => setPlaying(false));
  }

  return (
    <>
      <div className="motion-backdrop" ref={container} aria-hidden="true">
        <img src={poster} alt="" loading={eager ? 'eager' : 'lazy'} fetchPriority={eager ? 'high' : 'auto'} />
        <video
          ref={player}
          src={loadVideo ? video : undefined}
          poster={poster}
          muted
          loop
          playsInline
          preload="none"
          onPlaying={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
          onError={() => setPlaying(false)}
        />
      </div>
      <button className="motion-toggle" type="button" onClick={togglePlayback} aria-label={(playing ? 'Pause ' : 'Play ') + label}>
        <span className={playing ? 'motion-icon pause-icon' : 'motion-icon play-icon'} aria-hidden="true" />
      </button>
    </>
  );
}
