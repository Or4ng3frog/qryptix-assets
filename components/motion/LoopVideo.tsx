'use client';

import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'framer-motion';

type LoopVideoProps = {
  /** Basename in /public/media, e.g. "qtx-hero-core" → .webm, .mp4, -poster.webp */
  name: string;
  className?: string;
  /** Accessible description. Without it the video is treated as decorative. */
  label?: string;
};

/**
 * Silent, seamless background loop (first frame = last frame).
 * - Poster is the loop's first frame, so playback starts without a visual jump.
 * - Sources are only attached once the element is near the viewport; hidden
 *   elements (display:none) never intersect and therefore never download.
 * - Pauses off-screen; prefers-reduced-motion shows the poster only.
 */
export function LoopVideo({ name, className, label }: LoopVideoProps) {
  const ref = useRef<HTMLVideoElement>(null);
  const reduce = useReducedMotion();
  const [load, setLoad] = useState(false);
  const base = `/media/${name}`;

  useEffect(() => {
    const el = ref.current;
    if (!el || reduce) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setLoad(true);
          if (el.currentSrc) el.play().catch(() => {});
        } else {
          el.pause();
        }
      },
      { rootMargin: '200px' },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [reduce]);

  // Sources render after `load` flips, so the element has to be told to pick them up.
  useEffect(() => {
    const el = ref.current;
    if (!el || !load || reduce) return;
    el.load();
    el.play().catch(() => {});
  }, [load, reduce]);

  if (reduce) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={`${base}-poster.webp`} alt={label ?? ''} aria-hidden={label ? undefined : true} className={className} />;
  }

  return (
    <video
      ref={ref}
      className={className}
      poster={`${base}-poster.webp`}
      muted
      loop
      playsInline
      preload="none"
      disablePictureInPicture
      aria-hidden={label ? undefined : true}
      aria-label={label}
    >
      {load && (
        <>
          <source src={`${base}.webm`} type="video/webm" />
          <source src={`${base}.mp4`} type="video/mp4" />
        </>
      )}
    </video>
  );
}
