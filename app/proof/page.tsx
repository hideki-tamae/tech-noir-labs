import type { Metadata } from "next";
import AlexaCredit from "@/components/site/AlexaCredit";
import Image from "next/image";
import Consult from "@/components/site/Consult";
import Link from "next/link";
import { BookingCta } from "@/components/site/Cta";
import { BrandMark } from "@/components/site/BrandMark";
import FlowFigure, { type FlowStep } from "@/components/site/FlowFigure";
import { HUBSPOT_FLOW, LINE_FLOW, LINE_SUPPORT, N8N_FLOW } from "@/lib/flows";
import {
  AILA_VIDEO_URL,
  CONSULT_MINUTES,
  ENGAWA_URL,
  ACES_ARTICLE_URL,
  TOUKA_URL,
  SOLUNA_URL,
  SOLUNA_CLAIM_URL,
  NFT_GALLERY_URL,
  NFT_COLLECTION_URL,
  HAIS_VOICE_URL,
  HAIS_URL,
  GAME_DEMO_URL,
  PLANETARIUM_URL,
  OMORI_URL,
} from "@/lib/site";

export const metadata: Metadata = {
  title: "実績｜実装してきたものと、その区分",
  description:
    "Tech Noir Labsが実装・公開してきたものを、顧客の導入事例・自社プロダクト・ハッカソン提出物・構想モデルに分けて掲載します。",
  alternates: { canonical: "/proof" },
  openGraph: { url: "/proof", title: "実績｜Tech Noir Labs" },
};

type Item = {
  name: string;
  cats: string[];
  status: string;
  meta?: string;
  logo?: "ethglobal" | "zenn" | "line" | "hubspot" | "n8n";
  flow?: FlowStep[];
  role?: string;
  body: React.ReactNode;
  image?: { src: string; alt: string; width: number; height: number; note?: string; href?: string; className?: string };
  links?: { href: string; label: string }[];
};

function Group({
  id,
  mark,
  label,
  note,
  items,
  empty,
}: {
  id: string;
  mark: string;
  label: string;
  note: string;
  items: Item[];
  empty?: string;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-h`} className="border-t border-line py-14 md:py-20">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <p className="inline-block border border-gold px-2 py-0.5 text-xs font-semibold text-gold">
          {mark}
        </p>
        <h2 id={`${id}-h`} className="mt-4 text-2xl font-bold md:text-3xl">
          {label}
        </h2>
        <p className="mt-3 max-w-3xl text-ink-soft">{note}</p>

        {items.length === 0 ? (
          <p className="mt-8 border border-dashed border-ink-mute bg-paper p-6 text-ink-soft">
            {empty}
          </p>
        ) : (
          <ul className="mt-8 grid gap-6 md:grid-cols-2">
            {items.map((it) => (
              <li key={it.name} className="flex flex-col border border-line bg-paper p-7">
                {it.image && (
                  <figure className="mb-5">
                    {(() => {
                      const img = (
                        <Image
                          src={it.image.src}
                          alt={it.image.alt}
                          width={it.image.width}
                          height={it.image.height}
                          sizes={it.image.className ? "(min-width: 768px) 900px, 180vw" : "(min-width: 768px) 500px, 100vw"}
                          className={`w-full ${it.image.className ?? ""}`}
                        />
                      );
                      return it.image.href ? (
                        <a href={it.image.href} target="_blank" rel="noopener noreferrer" className="block transition-opacity hover:opacity-90">
                          {img}
                          <span className="sr-only">（{it.name}の作品ページを新しいタブで開く）</span>
                        </a>
                      ) : (
                        img
                      );
                    })()}
                    {it.image.note && <figcaption className="mt-2 text-xs text-ink-mute">{it.image.note}</figcaption>}
                  </figure>
                )}
                {it.flow && <FlowFigure steps={it.flow} className="mb-5" />}
                {it.logo && it.logo !== "ethglobal" && <BrandMark brand={it.logo} className="mb-4" />}
                {it.logo === "ethglobal" && (
                  <Image src="/images/ethglobal.png" alt="ETHGlobal" width={334} height={90} className="mb-4 h-9 w-auto self-start" />
                )}
                <h3 className="text-xl font-bold">{it.name}</h3>
                {it.meta && <p className="mt-1 text-sm text-ink-mute">{it.meta}</p>}
                <ul className="mt-3 flex flex-wrap gap-2 text-xs" aria-label="分類と状態">
                  {it.cats.map((c) => (
                    <li key={c} className="border border-line bg-cream px-2 py-0.5">{c}</li>
                  ))}
                  <li className="border border-gold px-2 py-0.5 font-semibold text-gold">{it.status}</li>
                </ul>
                <p className="mt-4 flex-1 text-ink-soft">{it.body}</p>
                {it.role && (
                  <p className="mt-4 border-t border-line pt-3 text-sm">
                    <span className="font-semibold text-gold">担当・位置づけ：</span>
                    {it.role}
                  </p>
                )}
                {it.links && (
                  <ul className="mt-3">
                    {it.links.map((l) => (
                      <li key={l.href}>
                        <a
                          href={l.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-11 items-center text-sm font-semibold text-gold underline underline-offset-4"
                        >
                          {l.label}
                          <span className="sr-only">（{it.name}・新しいタブ）</span>
                        </a>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}

const own: Item[] = [
  {
    name: "HAIS（命の家計簿）",
    cats: ["Webアプリケーション"],
    status: "紹介ページを公開・画面は検証用データ",
    meta: "Hyper Asset Integrity System",
    body: "声などから、見えにくい痛みや負担を記録できるデータにすることを目指す仕組みです。医療上の診断を行うものではありません。",
    image: { src: "/images/hais-dashboard.jpg", alt: "HAISの組織向け画面。検証用のサンプルデータを表示", width: 1200, height: 631, note: "画面の数字は、すべて検証用のサンプルデータです。" },
    links: [
      { href: HAIS_URL, label: "HAISの紹介ページを見る" },
      { href: HAIS_VOICE_URL, label: "声の解析画面（パスワードが必要です）" },
    ],
  },
  {
    name: "SOLUNA",
    cats: ["Web3・ブロックチェーン"],
    status: "テスター向けに公開",
    meta: "Web3のケアトークン",
    body: "経済的に評価されにくいケアの価値を、記録し、循環させることを目指しています。投資の勧誘ではありません。",
    image: { src: "/images/soluna.jpg", alt: "SOLUNAの紹介ページの画面", width: 1200, height: 800 },
    links: [
      { href: SOLUNA_URL, label: "SOLUNAのページを見る" },
      { href: SOLUNA_CLAIM_URL, label: "ケアトークンのテスター向け受け取りページ" },
    ],
  },
  {
    name: "NFT・デジタル作品",
    cats: ["Web3・ブロックチェーン", "音楽・クリエイティブ"],
    status: "公開中",
    meta: "Web3 / NFT",
    body: "江戸から約400年続く日本の伝統文化・浮世絵。当時の最新技術である木版画で、時代の空気や流行を広く世に届けた大衆芸術です。その美意識に着想を得た作品をNFTとして再構築し、国境や時代を超えて3D空間で体験・展示する新たな取り組みです。",
    image: { src: "/images/nft-works.jpg", alt: "PROJECT: Re-VERSEのNFT作品4点", width: 900, height: 900 },
    links: [
      { href: NFT_COLLECTION_URL, label: "OpenSeaで作品を見る" },
      { href: NFT_GALLERY_URL, label: "3Dの展示空間に入る" },
    ],
  },
  {
    name: "LINE配信の自動化基盤",
    cats: ["AIエージェント・自動化"],
    status: "本番稼働",
    logo: "line",
    meta: "Cloudflare Workers + D1",
    body: `OSSをベースに拡張した配信基盤。本番で稼働しています。${LINE_SUPPORT}`,
    flow: LINE_FLOW,
  },
  {
    name: "冬空の灯／PLANETARIUM",
    cats: ["音楽・クリエイティブ"],
    status: "公開中",
    meta: "音楽アルバム",
    body: "田前 秀樹の音楽アルバム2作品です。『冬空の灯』（Touka no Akari）と、生成AIと協働してつくった全14曲の『PLANETARIUM』。PLANETARIUMは、制作開始から約\u206077時間で全曲の配信用音源がそろい、作品ページは日本語版と英語版を公開しています。",
    image: { src: "/images/albums-pair.jpg", alt: "アルバム『冬空の灯』のジャケットと、PLANETARIUMのイメージ", width: 1280, height: 1000 },
    links: [
      { href: TOUKA_URL, label: "冬空の灯を見る" },
      { href: PLANETARIUM_URL, label: "PLANETARIUMを見る" },
    ],
  },
  {
    name: "A.I.L.A. FIGHTERS",
    cats: ["ゲーム・デジタルIP"],
    status: "デモを公開中",
    meta: "ブラウザで遊べる3D格闘ゲーム",
    body: "社会課題の象徴と向き合い、倒すのではなく解きほぐしていく世界観のゲームです。",
    image: { src: "/images/social-symbols.jpg", alt: "A.I.L.A. FIGHTERSに登場する、社会課題の象徴12体", width: 1600, height: 900 },
    links: [
      { href: GAME_DEMO_URL, label: "ブラウザで遊ぶ（英語版・PC向け）" },
      { href: AILA_VIDEO_URL, label: "YouTubeで制作の様子を見る" },
    ],
  },
  {
    name: "n8nによる業務自動化ワークフロー",
    cats: ["AIエージェント・自動化"],
    status: "自社の業務で運用",
    meta: "n8n",
    logo: "n8n",
    flow: N8N_FLOW,
    body: "定型の連絡・整理作業を自動化するワークフローを、自社の業務で設計・運用しています。",
  },
  {
    name: "HubSpot 名刺フォローアップ自動化",
    cats: ["AIエージェント・自動化"],
    status: "自社の業務で運用",
    logo: "hubspot",
    flow: HUBSPOT_FLOW,
    meta: "稼働中・自社業務で使用",
    body: "名刺情報から企業調査・お礼メールの下書き作成・HubSpotへの書き戻しまでを行う仕組み。メールは送信せず、下書きを人が確認してから使う設計です。",
    role: "設計・実装",
  },
  {
    name: "心の重り偏差値マップ",
    cats: ["Webアプリケーション"],
    status: "公開中",
    meta: "Webアプリ｜見えない重荷を可視化する",
    body: "これまで背負ってきた重さを、質問に答えて地図のように眺めるWebアプリです（無料・約3分）。医療上の診断ではありません。",
    image: { src: "/images/omori-app-v1.jpg", alt: "心の重り偏差値マップのイメージ。等高線の地図の上に置かれた金色のバーベル", width: 1280, height: 838 },
    links: [
      { href: OMORI_URL, label: "アプリを試す" },
    ],
  },
  {
    name: "『AIエージェント設計論』",
    cats: ["書籍・記事"],
    status: "出版済み",
    meta: "書籍（著者）",
    body: "AIエージェントの設計の考え方をまとめた書籍。Amazonで出版しています。続く『実践編 — 理論を、動くコードにする』はZennで公開。設計の考え方を、手を動かして確かめるための一冊です。",
    image: { src: "/images/book-agent-v2.jpg", alt: "書籍『AIエージェント設計論』と『実践編』の表紙", width: 1280, height: 1140 },
    links: [
      { href: "https://zenn.dev/hideki_tamae/books/ai-agent-implementation-guide", label: "実践編をZennで見る" },
    ],
  },
  {
    name: "ACEs×ヤングケアラーの記事",
    cats: ["書籍・記事"],
    status: "公開中",
    meta: "当事者として執筆",
    body: "「ACEs ヤングケアラー」のGoogle検索で、検索結果の先頭に表示されています（AIによる概要を除く。2026年12月16日時点）。",
    image: { src: "/images/aces-search.jpg", alt: "「ACEs ヤングケアラー」の検索結果。AIによる概要の下の先頭に、田前秀樹のnote記事が表示されている", width: 1000, height: 1154, note: "2026年12月16日の検索画面。順位は、時期や環境で変わります。" },
    links: [
      { href: ACES_ARTICLE_URL, label: "記事を読む" },
    ],
  },
];

const hack: Item[] = [
  {
    name: "ReleaseKey",
    cats: ["AIエージェント・自動化", "Web3・ブロックチェーン"],
    status: "ハッカソン提出・テストネットで検証",
    meta: "ETHGlobal Tokyo 2026（チーム出場）",
    logo: "ethglobal",
    body: <>AIが準備し、公開は人が決める。AIと人の承認設計を形にした提出物です。<AlexaCredit end="共に出場しました。" />提出後も改良を続け、契約16件・サーバー92件の自動テストに合格しています（2026年12月16日に確認）。</>,
  },
  {
    name: "Engawa（縁側）",
    cats: ["AIエージェント・自動化", "Webアプリケーション"],
    status: "ハッカソン提出",
    logo: "zenn",
    meta: "Next.js / Cloud Run",
    body: "支援の「引き継ぎ」を扱うツール。第5回 Agentic AI Hackathon with Google Cloud に提出しました。窓口ごとに何度も同じ説明をする手間を省き、行政、病院、支援者、お客様の問題解決を速くすることを目指しています。AIの振る舞いを確かめる評価40件と、自動テスト132件に合格しています（2026年12月17日に確認）。",
    links: [
      { href: ENGAWA_URL, label: "Zennで作品ページを見る" },
    ],
  },
];

const models: { name: string; goal: string; body: string }[] = [
  {
    name: "B2B SaaS 企業",
    goal: "営業の取りこぼしを減らす",
    body: "問い合わせへの一次対応と情報整理をAIエージェントで支え、最終判断は営業担当が行う構成。",
  },
  {
    name: "E-Commerce 事業",
    goal: "手作業の発注・在庫管理を減らす",
    body: "n8nなどのワークフローで定型作業を自動化し、例外処理は人が確認する構成。",
  },
  {
    name: "Healthcare & Clinic",
    goal: "問診前の情報整理を支える",
    body: "個人情報の取り扱いを最小限にしたうえで、受付前の情報整理を支援する構成。",
  },
];

export default function ProofPage() {
  return (
    <>
      <section className="on-dark relative isolate overflow-hidden bg-night text-white">
        <Image src="/images/hero-still.jpg" alt="" fill sizes="100vw" className="-z-20 object-cover opacity-25" />
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-night/70" />
        <div className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-24">
          <p className="text-xs font-semibold tracking-[0.3em] text-gold-bright">WORK</p>
          <h1 className="mt-4 text-3xl font-bold md:text-5xl">
            <span className="ph">実装してきたものと、</span>
            <span className="ph">その区分。</span>
          </h1>
          <p className="mt-6 max-w-3xl text-white/85 md:text-lg">
            できたこと・できないことを正直に伝えるため、実績は4つに分けて載せています。構想モデルを、顧客の導入実績のようには見せません。
          </p>
          <ul className="mt-8 flex flex-wrap gap-3 text-sm">
            {[
              ["#customers", "顧客の導入事例"],
              ["#own", "自社プロダクト・公開プロジェクト"],
              ["#hackathon", "ハッカソン提出物"],
              ["#models", "仮説検証用の構想モデル"],
            ].map(([href, t]) => (
              <li key={href}>
                <a href={href} className="inline-flex min-h-11 items-center border border-white/40 px-4 hover:bg-white hover:text-night">
                  {t}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <div className="bg-cream">
        <Group
          id="customers"
          mark="区分 A"
          label="顧客の導入事例"
          note="お客様の業務に導入し、成果を確認できたもの。公開の許可を得たものだけを載せます。"
          items={[]}
          empty="現在、公開許可のある顧客の導入事例・お客様の声は掲載していません。ご本人の許可をいただいたものから、イニシャル表記で順に追加します。"
        />
        <Group
          id="own"
          mark="区分 B"
          label="自社プロダクト・公開プロジェクト"
          note="自分たちでつくり、公開または運用しているもの。"
          items={own}
        />
        <Group
          id="hackathon"
          mark="区分 C"
          label="ハッカソン提出物"
          note="限られた期間でつくり、提出・公開したもの。顧客への導入実績ではありません。"
          items={hack}
        />
        <section id="models" aria-labelledby="models-h" className="border-t border-line py-14 md:py-20">
          <div className="mx-auto max-w-6xl px-5 md:px-8">
            <p className="inline-block border border-gold px-2 py-0.5 text-xs font-semibold text-gold">
              区分 D
            </p>
            <h2 id="models-h" className="mt-4 text-2xl font-bold md:text-3xl">
              仮説検証用の構想モデル
            </h2>
            <p className="mt-3 max-w-3xl text-ink-soft">
              業界の課題にTech Noir Labsの考え方を当てはめた設計案です。
              <strong className="font-semibold text-ink">
                特定のクライアントの実績ではなく、成果を保証するものでもありません。
              </strong>
            </p>
            <ul className="mt-8 grid gap-6 md:grid-cols-2">
              {models.map((m) => (
                <li key={m.name} className="border border-dashed border-ink-mute bg-paper p-7">
                  <h3 className="text-xl font-bold">{m.name}</h3>
                  <p className="mt-2 text-sm font-semibold text-gold">狙い：{m.goal}</p>
                  <p className="mt-4 text-ink-soft">{m.body}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <Consult />

        <section className="on-dark bg-night px-5 py-16 text-white md:px-8 md:py-24">
          <div className="mx-auto max-w-4xl">
            <h2 className="text-2xl font-bold md:text-3xl">
              <span className="ph">あなたの仕事に、</span>
              <span className="ph">どこまで使えるか。</span>
            </h2>
            <p className="mt-5 text-white/85 md:text-lg">
              {CONSULT_MINUTES}分の対話で、任せられる仕事と人が確かめる仕事を一緒に切り分けます。
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-6">
              <BookingCta>{CONSULT_MINUTES}分で導入余地を相談する（無料）</BookingCta>
              <Link href="/" className="inline-flex min-h-11 items-center text-sm underline underline-offset-4 hover:text-gold-bright">
                トップに戻る
              </Link>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
