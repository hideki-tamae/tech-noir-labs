"use client";

import { useState } from "react";

/* 映画の公式予告編（配給元のYouTube）。場面写真は転載せず、押したときだけ、その場で再生する。 */
const ID = "R0bZK24zAYo";

export default function FilmTrailer() {
  const [play, setPlay] = useState(false);

  return (
    <figure className="border border-line bg-paper p-4 md:p-5">
      <figcaption>
        <p className="text-xs font-semibold tracking-[0.25em] text-gold">映画｜公式予告編</p>
        <p className="mt-2 text-sm leading-[1.8] text-ink-soft">
          <span className="ph">藤野知明監督が、</span>
          <span className="ph">統合失調症の症状が現れた姉と、</span>
          <span className="ph">両親の姿を記録した</span>
          <span className="ph">ドキュメンタリーです（約2分）。</span>
        </p>
      </figcaption>
      <div className="relative mt-3 aspect-video w-full overflow-hidden bg-night">
        {play ? (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${ID}?autoplay=1&rel=0&hl=ja`}
            title="本予告編 映画『どうすればよかったか？』（藤野知明監督）"
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
            className="absolute inset-0 h-full w-full border-0"
          />
        ) : (
          <button
            type="button"
            onClick={() => setPlay(true)}
            data-no-wbr
            aria-label="映画『どうすればよかったか？』の予告編を再生する"
            className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-[radial-gradient(ellipse_at_50%_35%,rgba(255,255,255,0.12),transparent_65%)] px-4 text-white hover:bg-white/5 md:gap-5"
          >
            <span aria-hidden="true" className="h-px w-10 bg-gold-bright" />
            <span className="whitespace-nowrap font-serif text-[clamp(1.05rem,5vw,1.9rem)] tracking-[0.08em]">どうすればよかったか？</span>
            <span aria-hidden="true" className="flex size-12 items-center justify-center rounded-full bg-gold-bright text-night md:size-16">
              <svg viewBox="0 0 24 24" className="ml-1 size-6 md:size-7" fill="currentColor"><path d="M7 4v16l13-8z" /></svg>
            </span>
            <span className="text-xs font-semibold md:text-sm">予告編を再生する</span>
          </button>
        )}
      </div>
      <p className="mt-2 text-xs leading-[1.8] text-ink-mute">
        再生すると、YouTubeに接続します。
        <a href="https://dosureba.com/" target="_blank" rel="noopener noreferrer" className="ml-1 inline-block font-semibold text-gold underline underline-offset-4">
          映画の公式サイト<span className="sr-only">（新しいタブで開きます）</span>
        </a>
      </p>
    </figure>
  );
}
