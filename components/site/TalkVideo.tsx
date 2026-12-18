"use client";

import { useState } from "react";
import { preconnect } from "react-dom";

/* 外部の講演動画。動画は押したときだけ、その場で再生する。 */
const ID = "95ovIJ3dsNk";
const LOGO = "https://yt3.googleusercontent.com/ytc/AIdro_koIFcCOrvh0KThLNOiazAIDu6hcs8bjkGNwe1f6A_OYm8=s900-c-k-c0x00ffffff-no-rj";
const START = 5; // 再生を始める位置（秒）。TEDのロゴは約5〜8.5秒に映る。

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
          className="group mt-3 block w-full bg-night text-white"
        >
          {/* TED公式チャンネルのロゴ画像。複製せず、YouTubeから直接読み込む。 */}
          <span className="flex aspect-video w-full items-center justify-center bg-white">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={LOGO}
              alt="TED"
              width={900}
              height={900}
              referrerPolicy="no-referrer"
              className="h-[78%] w-auto rounded-full"
            />
          </span>
          <span className="flex min-h-14 items-center justify-center gap-3 py-3 group-hover:bg-white/10">
            <span aria-hidden="true" className="flex size-9 items-center justify-center rounded-full bg-gold-bright text-night">
              <svg viewBox="0 0 24 24" className="ml-0.5 size-4" fill="currentColor"><path d="M7 4v16l13-8z" /></svg>
            </span>
            <span className="text-sm font-semibold">TEDの講演を再生する</span>
          </span>
        </button>
      )}
      <p className="mt-2 text-xs leading-[1.8] text-ink-mute">
        <span className="inline-block">ロゴの画像は、YouTubeから読み込んでいます。</span>
        <a href={`https://youtu.be/${ID}?t=${START}`} target="_blank" rel="noopener noreferrer" className="ml-1 inline-block font-semibold text-gold underline underline-offset-4">
          YouTubeで見る<span className="sr-only">（新しいタブで開きます）</span>
        </a>
      </p>
    </figure>
  );
}
