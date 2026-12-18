import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import SiteHeader from "@/components/site/SiteHeader";
import SiteFooter from "@/components/site/SiteFooter";
import PhraseBreaks from "@/components/site/PhraseBreaks";
import { SITE_NAME, SITE_URL } from "@/lib/site";
import { GA_SNIPPET } from "@/lib/ga";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

const description =
  "AIエージェントと業務自動化の設計・実装、Webサービス開発。AIに任せる仕事を見極め、人が確かめながら使い続けられる仕組みをつくります。";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Tech Noir Labs｜AIエージェントを、現場で使える仕組みに。",
    template: "%s｜Tech Noir Labs",
  },
  description,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "ja_JP",
    siteName: SITE_NAME,
    url: SITE_URL,
    title: "Tech Noir Labs｜AIエージェントを、現場で使える仕組みに。",
    description,
  },
  twitter: { card: "summary_large_image", title: "Tech Noir Labs", description },
};

export const viewport: Viewport = {
  themeColor: "#14110c",
  width: "device-width",
  initialScale: 1,
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#org`,
      name: SITE_NAME,
      url: SITE_URL,
      logo: `${SITE_URL}/noirlogo.png`,
      founder: { "@id": `${SITE_URL}/#person` },
    },
    {
      "@type": "Person",
      "@id": `${SITE_URL}/#person`,
      name: "田前 秀樹",
      alternateName: "Hideki Tamae",
      jobTitle: "AIエンジニア",
      worksFor: { "@id": `${SITE_URL}/#org` },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ja" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body className="flex min-h-screen flex-col">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:bg-gold-bright focus:px-4 focus:py-2 focus:text-night"
        >
          本文へ移動
        </a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <SiteHeader />
        <main id="main" className="flex-1 pt-16 md:pt-20">
          {children}
        </main>
        <SiteFooter />
        <PhraseBreaks />
        {/* 閲覧とリンクのクリックの計測（Google アナリティクス 4） */}
        {process.env.NODE_ENV === "production" && <script dangerouslySetInnerHTML={{ __html: GA_SNIPPET }} />}
        {/* 閲覧数の計測（Vercel Web Analytics）。本番のビルドでだけ読み込む */}
        {process.env.NODE_ENV === "production" && (
          <>
            <script
              dangerouslySetInnerHTML={{
                __html: "window.va=window.va||function(){(window.vaq=window.vaq||[]).push(arguments)};",
              }}
            />
            <script defer src="/_vercel/insights/script.js" />
          </>
        )}
      </body>
    </html>
  );
}
