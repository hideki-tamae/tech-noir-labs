"use client";

import { useEffect, useRef, useState } from "react";

/*
 * 外部の講演動画。押してすぐ映るように、枠が近づいた時点でYouTubeの再生画面を先に用意し、
 * その上にTEDのロゴを重ねる。ロゴは押す操作を通すので、押すとそのままYouTube側で再生が始まる。
 */
const ID = "95ovIJ3dsNk";
const LOGO = "https://yt3.googleusercontent.com/ytc/AIdro_koIFcCOrvh0KThLNOiazAIDu6hcs8bjkGNwe1f6A_OYm8=s900-c-k-c0x00ffffff-no-rj";
const START = 5; // 再生を始める位置（秒）。TEDのロゴは約5〜8.5秒に映る。
const HOST = "https://www.youtube-nocookie.com";
const SRC = `${HOST}/embed/${ID}?start=${START}&rel=0&playsinline=1&enablejsapi=1&cc_load_policy=1&cc_lang_pref=ja&hl=ja`;

export default function TalkVideo() {
  const [near, setNear] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [pressed, setPressed] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const frame = useRef<HTMLIFrameElement>(null);

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setNear(true);
          io.disconnect();
        }
      },
      { rootMargin: "800px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // 映像が出るまでロゴを残し、黒い画面を見せない。通知が届かない場合は、押してから8秒でロゴを外す。
  useEffect(() => {
    if (!near) return;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const onMessage = (e: MessageEvent) => {
      if (e.source !== frame.current?.contentWindow || typeof e.data !== "string") return;
      try {
        if (JSON.parse(e.data)?.info?.playerState === 1) setPlaying(true);
      } catch {}
    };
    // ロゴは操作を通すので、押すと操作先が再生画面に移る。これを「押された」合図にする。
    const onBlur = () => {
      setTimeout(() => {
        if (document.activeElement !== frame.current) return;
        setPressed(true);
        timer ??= setTimeout(() => setPlaying(true), 8000);
      }, 0);
    };
    window.addEventListener("message", onMessage);
    window.addEventListener("blur", onBlur);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("message", onMessage);
      window.removeEventListener("blur", onBlur);
    };
  }, [near]);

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
      <div ref={box} data-no-wbr className="relative mt-3 overflow-hidden bg-night">
        <div className="aspect-video w-full" />
        {!playing && <div className="h-14" />}
        {near && (
          <iframe
            ref={frame}
            src={SRC}
            onLoad={() => frame.current?.contentWindow?.postMessage(JSON.stringify({ event: "listening", id: 1 }), HOST)}
            title="TEDの講演を再生する：How childhood trauma affects health across a lifetime | Nadine Burke Harris | TED"
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
            className="absolute inset-0 h-full w-full border-0"
          />
        )}
        {!playing && (
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 flex flex-col text-white">
            <div className="relative min-h-0 flex-1 bg-white">
              {/* TED公式チャンネルのロゴ画像。複製せず、YouTubeから直接読み込む。 */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={LOGO} alt="" width={900} height={900} referrerPolicy="no-referrer" className="absolute left-1/2 top-1/2 h-[78%] w-auto -translate-x-1/2 -translate-y-1/2 rounded-full" />
            </div>
            <div className="flex h-14 items-center justify-center gap-3 bg-night">
              <span className="flex size-9 items-center justify-center rounded-full bg-gold-bright text-night">
                <svg viewBox="0 0 24 24" className="ml-0.5 size-4" fill="currentColor"><path d="M7 4v16l13-8z" /></svg>
              </span>
              <span className="text-sm font-semibold">{pressed ? "読み込んでいます…" : "TEDの講演を再生する"}</span>
            </div>
          </div>
        )}
      </div>
      <p className="mt-2 text-xs leading-[1.8] text-ink-mute">
        <span className="inline-block">この枠は、YouTubeから読み込んでいます。</span>
        <a href={`https://youtu.be/${ID}?t=${START}`} target="_blank" rel="noopener noreferrer" className="ml-1 inline-block font-semibold text-gold underline underline-offset-4">
          YouTubeで見る<span className="sr-only">（新しいタブで開きます）</span>
        </a>
      </p>
    </figure>
  );
}
