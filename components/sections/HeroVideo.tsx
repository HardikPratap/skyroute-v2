"use client";

import { useEffect, useRef } from "react";
import { HERO_POSTER } from "@/lib/images";

/**
 * Background hero video that actually keeps playing.
 *
 * The bare <video autoPlay> attribute is unreliable: iOS Low Power Mode and
 * Data Saver silently block autoplay, and browsers pause background-tab video
 * and don't always resume it on return (also after a bfcache restore). That
 * shows up as a "stuck" / frozen hero. This wrapper nudges play() back on every
 * signal that it should be running, pauses when scrolled offscreen (battery),
 * and respects prefers-reduced-motion.
 */
export function HeroVideo() {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");

    const tryPlay = () => {
      if (reduce.matches || document.hidden) return;
      // play() rejects when the browser blocks autoplay (Low Power Mode etc.) —
      // swallow it and leave the poster/first frame; we'll retry on next signal.
      v.play().catch(() => {});
    };
    const onVisibility = () => {
      if (!document.hidden) tryPlay();
    };

    // Pause when the hero scrolls out of view; resume when it comes back. This
    // also recovers the "paused while offscreen and never resumed" browser bug.
    const io = new IntersectionObserver(
      ([entry]) => (entry.isIntersecting ? tryPlay() : v.pause()),
      { threshold: 0.1 },
    );

    v.addEventListener("canplay", tryPlay);
    v.addEventListener("loadeddata", tryPlay);
    document.addEventListener("visibilitychange", onVisibility);
    reduce.addEventListener?.("change", tryPlay);
    io.observe(v);
    tryPlay();

    return () => {
      v.removeEventListener("canplay", tryPlay);
      v.removeEventListener("loadeddata", tryPlay);
      document.removeEventListener("visibilitychange", onVisibility);
      reduce.removeEventListener?.("change", tryPlay);
      io.disconnect();
    };
  }, []);

  return (
    <video
      ref={ref}
      className="absolute inset-0 -z-10 size-full object-cover"
      autoPlay
      muted
      loop
      playsInline
      preload="auto"
      poster={HERO_POSTER}
      aria-hidden
    >
      <source src="/hero.mp4" type="video/mp4" />
    </video>
  );
}
