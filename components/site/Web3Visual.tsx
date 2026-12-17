"use client";

import { useEffect, useRef, useState } from "react";

/* Web3の映像。静止画を先に出し、広い画面で動きを許可している端末だけ、近づいてから読み込む。 */
export default function Web3Visual() {
  const ref = useRef<HTMLVideoElement>(null);
  const [src, setSrc] = useState<string>();
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    const still = window.matchMedia("(max-width: 767px), (prefers-reduced-motion: reduce)").matches;
    if (still) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setSrc("/Videos/web3-trust-v1.mp4");
        io.disconnect();
      },
      { rootMargin: "300px" },
    );
    io.observe(v);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (src) ref.current?.play().catch(() => {});
  }, [src]);

  const toggle = () => {
    const v = ref.current;
    if (!v) return;
    if (v.paused) v.play().catch(() => {});
    else v.pause();
  };

  return (
    <div className="relative aspect-video w-full overflow-hidden border border-white/15 md:aspect-[21/9]">
      <video
        ref={ref}
        src={src}
        muted
        loop
        playsInline
        preload="none"
        poster="/images/web3-trust.jpg"
        aria-hidden="true"
        tabIndex={-1}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        className="h-full w-full object-cover"
      />
      {src && (
        <button
          type="button"
          onClick={toggle}
          className="absolute bottom-3 right-3 min-h-11 border border-white/40 bg-black/70 px-3 text-xs text-white hover:bg-white hover:text-black"
        >
          {playing ? "映像を止める" : "映像を再生する"}
        </button>
      )}
    </div>
  );
}
