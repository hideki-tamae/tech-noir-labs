"use client";

import { useState } from "react";

/* 外部の講演動画。押すまではYouTubeに接続せず、押したときだけ、その場で再生する。 */
const ID = "95ovIJ3dsNk";
const START = 5; // 再生を始める位置（秒）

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
      <div className="relative mt-3 aspect-video w-full overflow-hidden bg-night">
        {play ? (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${ID}?autoplay=1&start=${START}&rel=0&cc_load_policy=1&cc_lang_pref=ja&hl=ja`}
            title="How childhood trauma affects health across a lifetime | Nadine Burke Harris | TED"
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
            className="absolute inset-0 flex flex-col items-center justify-center gap-3 text-white hover:bg-white/5"
          >
            <span aria-hidden="true" className="flex size-16 items-center justify-center rounded-full bg-gold-bright text-night">
              <svg viewBox="0 0 24 24" className="ml-1 size-7" fill="currentColor"><path d="M7 4v16l13-8z" /></svg>
            </span>
            <span className="text-sm font-semibold">講演を再生する</span>
          </button>
        )}
      </div>
      <p className="mt-2 text-xs leading-[1.8] text-ink-mute">
        再生すると、YouTubeに接続します。
        <a href={`https://youtu.be/${ID}?t=${START}`} target="_blank" rel="noopener noreferrer" className="ml-1 font-semibold text-gold underline underline-offset-4">
          YouTubeで見る<span className="sr-only">（新しいタブで開きます）</span>
        </a>
      </p>
    </figure>
  );
}
