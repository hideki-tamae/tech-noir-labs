"use client";

import { useState } from "react";
import { preconnect } from "react-dom";

/* 外部の講演動画。押すまではYouTubeに接続せず、押したときだけ、その場で再生する。 */
const ID = "95ovIJ3dsNk";
const START = 6; // 再生を始める位置（秒）

export default function TalkVideo() {
  const [play, setPlay] = useState(false);

  return (
    <figure className="border border-line bg-paper p-4 md:p-5">
      <figcaption>
        <p className="text-xs font-semibold tracking-[0.25em] text-gold">ACEsを知る｜TED</p>
        <p className="mt-2 text-base font-bold leading-[1.7] text-ink">
          <span className="ph">子どものころの逆境は、</span>
          <span className="ph">生涯の健康にどう影響するか。</span>
        </p>
        <p className="mt-1 text-sm leading-[1.8] text-ink-soft">小児科医ナディン・バーク・ハリス氏の講演です（英語・日本語字幕あり、約16分）。</p>
      </figcaption>
      {play ? (
        <div className="relative mt-3 aspect-video w-full overflow-hidden bg-night">
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${ID}?autoplay=1&start=${START}&rel=0&cc_load_policy=1&cc_lang_pref=ja&hl=ja`}
            title="How childhood trauma affects health across a lifetime | Nadine Burke Harris | TED"
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
            className="absolute inset-0 h-full w-full border-0"
          />
        </div>
      ) : (
        <button
          type="button"
          onClick={() => setPlay(true)}
          // 押した瞬間に接続の準備を始めて、再生までの待ちを短くする。
          onPointerDown={() => preconnect("https://www.youtube-nocookie.com")}
          data-no-wbr
          aria-label="TEDの講演（ナディン・バーク・ハリス氏）を再生する"
          className="group relative mt-3 flex aspect-video w-full flex-col items-center justify-center gap-3 overflow-hidden bg-night bg-[radial-gradient(ellipse_at_50%_30%,rgba(255,255,255,0.14),transparent_68%)] text-white md:gap-6"
        >
          {/* TEDのロゴは使わず、当サイトの書体で名前を大きく示す。 */}
          <span aria-hidden="true" className="pl-[0.18em] font-serif text-[clamp(3.75rem,17vw,9rem)] font-bold leading-none tracking-[0.18em]">TED</span>
          <span aria-hidden="true" className="h-px w-12 bg-gold-bright md:w-16" />
          <span className="flex items-center gap-3">
            <span aria-hidden="true" className="flex size-10 items-center justify-center rounded-full bg-gold-bright text-night transition-transform group-hover:scale-110 md:size-14">
              <svg viewBox="0 0 24 24" className="ml-0.5 size-5 md:size-6" fill="currentColor"><path d="M7 4v16l13-8z" /></svg>
            </span>
            <span className="text-sm font-semibold md:text-base">講演を再生する</span>
          </span>
        </button>
      )}
      <p className="mt-2 text-xs leading-[1.8] text-ink-mute">
        再生すると、YouTubeに接続します。
        <a href={`https://youtu.be/${ID}?t=${START}`} target="_blank" rel="noopener noreferrer" className="ml-1 inline-block font-semibold text-gold underline underline-offset-4">
          YouTubeで見る<span className="sr-only">（新しいタブで開きます）</span>
        </a>
      </p>
    </figure>
  );
}
