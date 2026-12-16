/**
 * サイト全体で使う確認済みの定数。
 * 相談時間は Calendly の予約枠（https://calendly.com/tamatixyan/40min）の実設定に合わせている。
 * 15分枠を新設した場合は、BOOKING_URL と CONSULT_MINUTES だけを差し替えればよい。
 */
export const SITE_URL = "https://www.technoir-labs.net";
export const SITE_NAME = "Tech Noir Labs";
export const BOOKING_URL = "https://calendly.com/tamatixyan/40min";
export const CONSULT_MINUTES = 40;
export const CONTACT_EMAIL = "tamae@technoir-labs.net";
export const AMAZON_AUTHOR_URL =
  "https://www.amazon.co.jp/stores/author/B0H1876FGT";

export const NAV = [
  { href: "/#solutions", label: "サービス" },
  { href: "/proof", label: "実績" },
  { href: "/company", label: "会社紹介" },
  { href: "/#contact", label: "相談する" },
] as const;

export const AILA_VIDEO_URL = "https://youtu.be/lzjv7BSu9k4";
export const PLANETARIUM_URL = "https://hideki-tamae.technoir-labs.net/planetarium/";
export const NFT_SHOWCASE_URL = "https://youtu.be/tp2c6_kDuc4";
