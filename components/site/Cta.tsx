import Link from "next/link";
import { BOOKING_URL } from "@/lib/site";

type Props = {
  children: React.ReactNode;
  tone?: "gold" | "ghost-dark" | "ghost-light";
  className?: string;
};

const base =
  "inline-flex min-h-12 items-center justify-center gap-2 px-6 py-3 text-center text-base font-semibold transition-colors rounded-sm";

const tones = {
  gold: "bg-gold-bright text-night hover:bg-white",
  "ghost-dark":
    "border border-white/50 text-white hover:bg-white hover:text-night",
  "ghost-light":
    "border border-ink/40 text-ink hover:bg-ink hover:text-cream",
};

/** 予約ページ（外部）へのCTA */
export function BookingCta({ children, tone = "gold", className = "" }: Props) {
  return (
    <a
      href={BOOKING_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={`${base} ${tones[tone]} ${className}`}
    >
      {children}
      <span className="sr-only">（新しいタブで予約ページを開きます）</span>
    </a>
  );
}

/** サイト内リンクのCTA */
export function PageCta({
  href,
  children,
  tone = "ghost-dark",
  className = "",
}: Props & { href: string }) {
  return (
    <Link href={href} className={`${base} ${tones[tone]} ${className}`}>
      {children}
    </Link>
  );
}
