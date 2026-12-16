"use client";

import { useEffect, useRef, useState } from "react";

/* ヒーロー背景の動画。動きを減らす設定の端末では再生せず、静止画を表示する。 */
export default function HeroVideo() {
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    ref.current?.play().catch(() => {});
  }, []);

  const toggle = () => {
    const v = ref.current;
    if (!v) return;
    if (v.paused) v.play().catch(() => {});
    else v.pause();
  };

  return (
    <>
      <video
        ref={ref}
        muted
        loop
        playsInline
        preload="metadata"
        poster="/images/hero-people.jpg"
        aria-hidden="true"
        tabIndex={-1}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        className="absolute inset-0 -z-20 h-full w-full object-cover opacity-70"
      >
        <source src="/Videos/hero-people.mp4" type="video/mp4" />
      </video>
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-gradient-to-b from-night/80 via-night/70 to-night md:bg-gradient-to-r md:from-night/95 md:via-night/70 md:to-night/30"
      />
      <button
        type="button"
        onClick={toggle}
        className="absolute right-3 top-3 z-10 min-h-11 border border-white/40 bg-night/70 px-3 text-xs text-white hover:bg-white hover:text-night"
      >
        {playing ? "背景の動きを止める" : "背景を再生する"}
      </button>
    </>
  );
}
