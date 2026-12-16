"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { BOOKING_URL, NAV } from "@/lib/site";

export default function SiteHeader() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <header className="on-dark fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-night/95 text-white backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 md:h-20 md:px-8">
        <Link
          href="/"
          onClick={close}
          className="flex items-center gap-2 min-[380px]:gap-3"
        >
          <Image
            src="/noirlogo.png"
            alt=""
            width={40}
            height={40}
            priority
            className="h-9 w-9 md:h-10 md:w-10"
          />
          <span className="whitespace-nowrap text-sm font-medium tracking-[0.12em] min-[380px]:text-base min-[380px]:tracking-[0.2em] md:text-lg">
            TECH NOIR <span className="text-gold-bright">LABS</span>
          </span>
        </Link>

        <nav aria-label="メインメニュー" className="hidden md:block">
          <ul className="flex items-center gap-8 text-sm">
            {NAV.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="py-2 text-white/90 transition-colors hover:text-gold-bright"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <a
          href={BOOKING_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="hidden min-h-11 items-center bg-gold-bright px-5 text-sm font-semibold text-night transition-colors hover:bg-white md:inline-flex"
        >
          無料で相談する
          <span className="sr-only">（新しいタブで予約ページを開きます）</span>
        </a>

        <button
          type="button"
          className="inline-flex h-11 min-w-11 shrink-0 items-center justify-center whitespace-nowrap border border-white/40 px-3 text-sm md:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? "閉じる" : "メニュー"}
        </button>
      </div>

      {open && (
        <nav
          id="mobile-menu"
          aria-label="モバイルメニュー"
          className="border-t border-white/10 bg-night md:hidden"
        >
          <ul className="mx-auto max-w-6xl px-5 py-2">
            {NAV.map((item) => (
              <li key={item.href} className="border-b border-white/10">
                <Link
                  href={item.href}
                  onClick={close}
                  className="flex min-h-12 items-center text-base"
                >
                  {item.label}
                </Link>
              </li>
            ))}
            <li className="py-4">
              <a
                href={BOOKING_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-12 items-center justify-center bg-gold-bright font-semibold text-night"
              >
                無料で相談する
                <span className="sr-only">（新しいタブで予約ページを開きます）</span>
              </a>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
