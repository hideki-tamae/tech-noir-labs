import type { Metadata } from "next";
import AlexaCredit from "@/components/site/AlexaCredit";
import Image from "next/image";
import { BookingCta } from "@/components/site/Cta";
import Story from "@/components/site/Story";
import { AMAZON_AUTHOR_URL, CONSULT_MINUTES, CONTACT_EMAIL } from "@/lib/site";

export const metadata: Metadata = {
  title: "会社紹介｜考え方と、代表紹介",
  description:
    "Tech Noir Labsの理念（Mission・Vision・Value）と、代表 田前秀樹のプロフィール、公開されている経歴・著書をご紹介します。",
  alternates: { canonical: "/company" },
  openGraph: { url: "/company", title: "会社紹介｜Tech Noir Labs" },
};

const values = [
  ["VALUE 01", "定義して、任せる。", "目的・材料・完了条件を明確にしてからAIに任せる。"],
  ["VALUE 02", "確かめて、責任を持つ。", "事実と推測を分け、重要な判断は人が行う。"],
  ["VALUE 03", "信頼を、成果につなげる。", "できたこと・できないことを正直に伝え、改善を続ける。"],
];

const timeline: [string, React.ReactNode][] = [
  ["2019年12月", "株式会社Limelien（資本金500万円・資本準備金2,000万円）を創業。"],
  ["2020年11月", "ソフトバンク ONE SHIP に加盟（株式会社Limelien）。"],
  [
    "2026年9月",
    <>
      <span className="block font-semibold text-ink">ETHGlobal Tokyo 2026</span>
      <span className="block">チーム「ReleaseKey」として出場。</span>
      <span className="block">
        <AlexaCredit end="共に参加。" />
      </span>
    </>,
  ],
  ["2026年11月", "「はじめての Claude Code 実演セミナー」（オンライン・11月30日）で講師を担当。"],
  ["2026年12月", "株式会社Limelienを退任。Tech Noir Labs として活動。"],
];

/* 創業者の主な実績。時系列の説明は「これまでの歩み」に置き、ここでは繰り返さない。 */
const achievements: [string, string[]][] = [
  ["著書", ["9冊を出版（2026年12月時点）。", "『AIエージェント設計論』ほか。", "Amazonで出版し、実践編はZennで公開。"]],
  ["発信", ["Qiita・Zenn・noteで発信"]],
  ["出場", ["ETHGlobal Tokyo 2026 出場"]],
  ["音楽", ["音楽配信の累計再生 70,768回", "（2026年12月時点・22の国と地域）"]],
];

/* 時期を示さずに載せているもの。 */
const others: [string, string][] = [
  ["受賞", "第2回ジャパンソーシャルビジネスサミット 審査員特別賞。"],
  ["講演", "複業先生で、高校生に向けて講演。講演先は熊本市立必由館高等学校ほか。"],
  ["刊行", "初版『Re-Verse Civilization』は日本・米国・中国・スペインの4か国で刊行。"],
  ["掲載", "NEO HILLS JAPAN。"],
];

export default function CompanyPage() {
  return (
    <>
      <section className="on-dark bg-night px-5 py-16 text-white md:px-8 md:py-24">
        <div className="mx-auto max-w-6xl">
          <p className="text-xs font-semibold tracking-[0.3em] text-gold-bright">ABOUT</p>
          <h1 className="mt-4 text-3xl font-bold md:text-5xl">
            <span className="ph">AIと共に、</span>
            <span className="ph">人の優しさと挑戦が</span>
            <span className="ph">報われる社会をつくる。</span>
          </h1>
          <p className="mt-6 max-w-3xl text-white/85 md:text-lg">
            Vision：一人ひとりがAIのチームを率い、人にしかできない仕事に力を注げる世界。
          </p>
        </div>
      </section>

      <Story />

      <section className="bg-paper px-5 py-16 md:px-8 md:py-24" aria-labelledby="val-h">
        <div className="mx-auto max-w-6xl">
          <p className="text-xs font-semibold tracking-[0.3em] text-gold">VALUE</p>
          <h2 id="val-h" className="mt-4 text-2xl font-bold md:text-3xl">私たちが大切にする3つ</h2>
          <ol className="mt-10 grid gap-6 md:grid-cols-3">
            {values.map(([no, t, d]) => (
              <li key={no} className="border border-line bg-cream p-7">
                <p className="text-xs font-semibold tracking-[0.25em] text-gold">{no}</p>
                <h3 className="mt-3 text-xl font-bold">{t}</h3>
                <p className="mt-3 text-ink-soft">{d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-cream px-5 py-16 md:px-8 md:py-24" aria-labelledby="who-h">
        <div className="mx-auto grid max-w-6xl items-start gap-10 md:grid-cols-[220px_1fr]">
          <Image
            src="/images/founder.jpg"
            alt="代表 田前 秀樹のポートレート"
            width={320}
            height={320}
            className="h-48 w-48 rounded-sm border border-line object-cover md:h-52 md:w-52"
          />
          <div>
            <p className="text-xs font-semibold tracking-[0.3em] text-gold">FOUNDER</p>
            <h2 id="who-h" className="mt-3 text-2xl font-bold md:text-3xl">
              <span className="ph">開発者：</span>
              <span className="ph">田前 秀樹</span>
            </h2>
            <p className="mt-2 text-sm font-semibold text-gold">AIエンジニア ／ 起業家 ／ Artist</p>
            <h3 className="mt-8 text-lg font-bold">実績・活動</h3>
            <dl className="mt-4 divide-y divide-line border-y border-line">
              {achievements.map(([k, lines]) => (
                <div key={k} className="grid gap-1 py-4 sm:grid-cols-[6rem_1fr]">
                  <dt className="text-sm font-semibold text-gold">{k}</dt>
                  <dd className="text-ink-soft">
                    {lines.map((line) => (
                      <span key={line} className="block">{line}</span>
                    ))}
                  </dd>
                </div>
              ))}
            </dl>
            <p className="mt-6 flex flex-wrap gap-x-6 text-sm">
              <a href={AMAZON_AUTHOR_URL} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center font-semibold text-gold underline underline-offset-4">
                Amazon著者ページ<span className="sr-only">（新しいタブ）</span>
              </a>
            </p>
          </div>
        </div>
      </section>

      <section className="bg-paper px-5 py-16 md:px-8 md:py-24" aria-labelledby="history-h">
        <div className="mx-auto max-w-3xl">
          <p className="text-xs font-semibold tracking-[0.3em] text-gold">HISTORY</p>
          <h2 id="history-h" className="mt-4 text-2xl font-bold md:text-3xl">これまでの歩み</h2>
          <ol className="mt-8 divide-y divide-line border-y border-line">
            {timeline.map(([k, v]) => (
              <li key={k} className="grid gap-1 py-4 sm:grid-cols-[8rem_1fr]">
                <span className="text-sm font-semibold text-gold">{k}</span>
                <span className="text-ink-soft">{v}</span>
              </li>
            ))}
          </ol>
          <h3 className="mt-12 text-lg font-bold">受賞・講演・掲載</h3>
          <dl className="mt-4 divide-y divide-line border-y border-line">
            {others.map(([k, v]) => (
              <div key={k} className="grid gap-1 py-4 sm:grid-cols-[8rem_1fr]">
                <dt className="text-sm font-semibold text-gold">{k}</dt>
                <dd className="text-ink-soft">{v}</dd>
              </div>
            ))}
          </dl>
          <Image src="/images/oneship.png" alt="ソフトバンク ONE SHIP ビジネスパートナー" width={900} height={469} className="mt-8 h-16 w-auto" />
        </div>
      </section>

      <section className="bg-cream px-5 py-16 md:px-8 md:py-20" aria-labelledby="entity-h">
        <div className="mx-auto max-w-3xl">
          <h2 id="entity-h" className="text-xl font-bold md:text-2xl">事業者情報</h2>
          <dl className="mt-6 divide-y divide-line border-y border-line">
            <div className="grid gap-1 py-4 sm:grid-cols-[8rem_1fr]">
              <dt className="text-sm font-semibold text-gold">運営</dt>
              <dd>Tech Noir Labs（代表 田前 秀樹）</dd>
            </div>
            <div className="grid gap-1 py-4 sm:grid-cols-[8rem_1fr]">
              <dt className="text-sm font-semibold text-gold">所在地</dt>
              <dd>東京都渋谷区</dd>
            </div>
            <div className="grid gap-1 py-4 sm:grid-cols-[8rem_1fr]">
              <dt className="text-sm font-semibold text-gold">事業内容</dt>
              <dd className="text-ink-soft">AIエージェント・業務自動化の設計と実装／Webサービス・プロダクト開発／NFTなどWeb3の実装／企業向けAI導入・開発相談／Kindle出版の伴走／執筆・講演・ワークショップ</dd>
            </div>
            <div className="grid gap-1 py-4 sm:grid-cols-[8rem_1fr]">
              <dt className="text-sm font-semibold text-gold">連絡先</dt>
              <dd>
                <a href={`mailto:${CONTACT_EMAIL}`} className="underline underline-offset-4">{CONTACT_EMAIL}</a>
              </dd>
            </div>
          </dl>
        </div>
      </section>

      <section className="on-dark bg-night px-5 py-16 text-white md:px-8 md:py-24">
        <div className="mx-auto max-w-4xl">
          <h2 className="text-2xl font-bold md:text-3xl">
            <span className="ph">まずは{CONSULT_MINUTES}分、</span>
            <span className="ph">話を聞かせてください。</span>
          </h2>
          <div className="mt-8">
            <BookingCta>{CONSULT_MINUTES}分で導入余地を相談する（無料）</BookingCta>
          </div>
        </div>
      </section>
    </>
  );
}
