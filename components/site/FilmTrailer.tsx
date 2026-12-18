"use client";

import { useState } from "react";

/* 映画の公式予告編（配給元のYouTube）。動画は押したときだけ、その場で再生する。 */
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
      {play ? (
        <div className="relative mt-3 aspect-video w-full overflow-hidden bg-night">
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${ID}?autoplay=1&rel=0&hl=ja`}
            title="本予告編 映画『どうすればよかったか？』（藤野知明監督）"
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
          data-no-wbr
          aria-label="映画『どうすればよかったか？』の予告編を再生する"
          className="group mt-3 block w-full bg-night text-white"
        >
          {/* 表紙は配給元の予告編のもの。複製せず、YouTubeから直接読み込む。文字と顔が隠れないよう、再生ボタンは下に置く。 */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={`https://i.ytimg.com/vi/${ID}/maxresdefault.jpg`}
            alt="映画『どうすればよかったか？』本予告編の表紙。食卓を囲む家族の写真。"
            width={1280}
            height={720}
            loading="lazy"
            referrerPolicy="no-referrer"
            className="block h-auto w-full"
          />
          <span className="flex min-h-14 items-center justify-center gap-3 py-3 group-hover:bg-white/10">
            <span aria-hidden="true" className="flex size-9 items-center justify-center rounded-full bg-gold-bright text-night">
              <svg viewBox="0 0 24 24" className="ml-0.5 size-4" fill="currentColor"><path d="M7 4v16l13-8z" /></svg>
            </span>
            <span className="text-sm font-semibold">予告編を再生する</span>
          </span>
        </button>
      )}
      <p className="mt-2 text-xs leading-[1.8] text-ink-mute">
        <span className="inline-block">表紙の画像は、YouTubeから読み込んでいます。</span>
        <a href="https://dosureba.com/" target="_blank" rel="noopener noreferrer" className="ml-1 inline-block font-semibold text-gold underline underline-offset-4">
          映画の公式サイト<span className="sr-only">（新しいタブで開きます）</span>
        </a>
      </p>
    </figure>
  );
}
