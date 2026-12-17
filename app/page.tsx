import Image from "next/image";
import Web3Stack from "@/components/site/Web3Stack";
import Autonomy from "@/components/site/Autonomy";
import Offers from "@/components/site/Offers";
import AlexaCredit from "@/components/site/AlexaCredit";
import Link from "next/link";
import type { Metadata } from "next";
import Section from "@/components/site/Section";
import TechStack from "@/components/site/TechStack";
import { BookingCta, PageCta } from "@/components/site/Cta";
import FlowFigure from "@/components/site/FlowFigure";
import { LINE_FLOW, LINE_SUPPORT } from "@/lib/flows";
import { BrandMark } from "@/components/site/BrandMark";
import HeroVideo from "@/components/site/HeroVideo";
import Flags from "@/components/site/Flags";
import Icon from "@/components/site/Icon";
import MusicStores from "@/components/site/MusicStores";
import SocialSymbols from "@/components/site/SocialSymbols";
import OwnSystems from "@/components/site/OwnSystems";
import {
  AMAZON_AUTHOR_URL,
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
  FUKUGYO_SENSEI_URL,
  JSBS_AWARD_URL,
  NOTE_URL,
  CONSULT_MINUTES,
  PLANETARIUM_URL,
} from "@/lib/site";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

/* お悩み → こう解決します → 実例 の順で見せる。効果の約束はせず、実際に行うことだけを書く。 */
const pains = [
  {
    pain: "何からAIに任せればいいか分からない",
    img: "pain-decide",
    alt: "資料を前に口元に手を当てて考える人のイメージ",
    situations: ["同じ説明を、AIに何度もしている。", "どこまで任せてよいか、決めきれない。"],
    fix: "仕事を「任せる」「確かめる」「人が決める」に分け、最初に試す業務を決めます。",
    support: ["業務の整理", "AIエージェントの設計"],
    proof: { label: "実例：自社の10の役割を見る", href: "#team" },
    action: { label: "無料で診断する", href: "https://tnl-ai-delegation.vercel.app", external: true },
  },
  {
    pain: "試作はできたが、現場で続かない",
    img: "pain-continue-v2",
    alt: "ノートパソコンを一緒に見ながら相談する男女のイメージ",
    situations: ["動くものはあるのに、使われなくなった。", "直せる人がいなくて、止まっている。"],
    fix: "人が確かめる手順と、改善の回し方まで含めて実装します。",
    support: ["実装・テスト", "公開後の保守"],
    proof: { label: "実例：つくって公開したものを見る", href: "/proof" },
    action: { label: "相談する", href: "#contact", external: false },
  },
  {
    pain: "サイトやツールの安全が心配",
    img: "pain-repeat",
    alt: "夜のオフィスで書類を手に考え込む人のイメージ",
    situations: ["パスワードや鍵が、どこかに残っていないか不安。", "公開の直前に問題が見つかり、予定がずれる。"],
    fix: "秘密情報の混入、公開設定の穴、使っている部品の既知の弱点を調べ、直す順番をお示しします。",
    support: ["公開前の安全点検", "公開後の保守"],
    proof: { label: "守り方の3つの時点を見る", href: "#security" },
    action: { label: "相談する", href: "#contact", external: false },
    note: "調べるだけの点検です。攻撃を伴う診断や、認証の取得支援は含みません。",
  },
  {
    pain: "引き継ぎや情報整理が、人に偏っている",
    img: "pain-handover-v2",
    alt: "机の資料を整理している手元のイメージ",
    situations: ["名刺交換やお問い合わせの後の対応が、後回しになる。", "担当者がいないと、経緯が分からない。"],
    fix: "記録・共有・引き継ぎを、仕組みの側に移します。",
    support: ["業務自動化", "顧客対応の仕組み"],
    proof: { label: "実例：HubSpot・LINEの自動化を見る", href: "/proof#own" },
    action: { label: "相談する", href: "#contact", external: false },
  },
];

/* 情報漏えいへの備え。実際に行う確認だけを書き、攻撃を伴う診断や法律判断は含めない。 */
const security = [
  { icon: "code" as const, t: "つくるとき", d: "守る仕組みを、最初から組み込みます。", items: ["ログインと、見られる範囲の権限", "入力値の確認", "パスワードや鍵をコードに書かない"] },
  { icon: "lock" as const, t: "公開する前", d: "漏れる入口がないかを点検します。", items: ["秘密情報の混入", "公開設定（HTTPSなど）の穴", "使っている部品の既知の弱点"] },
  { icon: "refresh" as const, t: "公開したあと", d: "新しい弱点に、気づき続けます。", items: ["部品の更新と弱点情報の確認", "使わなくなった権限やアカウントの整理", "直す順番の見直し"] },
];

const values = [
  {
    no: "VALUE 01",
    icon: "pen" as const,
    title: "定義して、任せる。",
    body: "目的・材料・完了条件を言葉にしてから、AIに渡します。",
    proof: "相談の最初に、この3つを一緒に書き出します。",
  },
  {
    no: "VALUE 02",
    icon: "check" as const,
    title: "確かめて、責任を持つ。",
    body: "事実と推測を分けて読み、大事な操作は人が承認します。",
    proof: "ReleaseKeyは「AIが準備し、公開は人が決める」設計です。",
  },
  {
    no: "VALUE 03",
    icon: "team" as const,
    title: "信頼を、成果につなげる。",
    body: "誇張せず、できたこと・できないことを正直に伝えます。",
    proof: "実績ページでは、顧客事例・自社制作・ハッカソン提出物・構想を分けて載せています。",
  },
];

const steps = [
  { icon: "chat" as const, t: "相談", d: `${CONSULT_MINUTES}分の対話で、困りごとと目的を聞きます。` },
  { icon: "search" as const, t: "課題整理", d: "任せる仕事・確かめる仕事・人が決める仕事に分けます。" },
  { icon: "pen" as const, t: "設計・試作", d: "小さく動くものを作り、実際の業務で試せる形にします。" },
  { icon: "check" as const, t: "実装・確認", d: "つくった結果を、人が確かめられる手順とあわせて仕上げます。" },
  { icon: "refresh" as const, t: "運用・改善", d: "使い続けた結果を見て、直すところを直します。" },
];

export default function Home() {
  return (
    <>
      {/* 1. HERO */}
      <section className="on-dark relative isolate overflow-hidden bg-night text-white">
        <HeroVideo />
        <div className="mx-auto max-w-6xl px-5 pb-16 pt-4 md:px-8 md:pb-24 md:pt-28">
          <p className="text-xs font-semibold tracking-[0.3em] text-gold-bright md:text-sm">
            TECH NOIR LABS ｜ AI AGENT ARCHITECTURE
          </p>
          <h1 className="mt-6 max-w-4xl text-[clamp(1.4rem,6.6vw,2rem)] font-bold leading-[1.45] md:text-6xl md:leading-[1.35]">
            <span className="ph">AIエージェントを、</span>
            <span className="ph">現場で使える仕組みに。</span>
          </h1>
          <p className="mt-8 max-w-2xl text-base text-white/85 md:text-xl md:leading-9">
            業務の整理から設計・実装・検証まで。AIにどこまで任せ、どこで人が確かめるかを設計し、使い続けられる仕組みをつくります。
          </p>
          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <BookingCta>{CONSULT_MINUTES}分で導入余地を相談する（無料）</BookingCta>
            <PageCta href="/proof">実装事例を見る</PageCta>
          </div>
          <p className="mt-6 text-sm text-white/70">
            <span className="ph">構想を実装し、</span>
            <span className="ph">成果へ。</span>
            <span className="ph">― 田前 秀樹</span>
            <span className="ph">（AIエンジニア・起業家・Artist）</span>
          </p>

          <dl className="mt-14 grid gap-px overflow-hidden border border-white/15 bg-white/15 md:mt-20 md:grid-cols-3">
            <div className="bg-night/90 p-6">
              <dt className="text-xs font-semibold tracking-[0.2em] text-gold-bright">
                誰の、どんな課題を
              </dt>
              <dd className="mt-3 text-sm leading-7 text-white/90 md:text-base">
                AIを仕事に取り入れたいが、何から任せてよいか決めきれない企業・チーム・個人事業の方。
              </dd>
            </div>
            <div className="bg-night/90 p-6">
              <dt className="text-xs font-semibold tracking-[0.2em] text-gold-bright">
                何をどこまで
              </dt>
              <dd className="mt-3 text-sm leading-7 text-white/90 md:text-base">
                業務の整理、AIエージェントの設計と実装、Webサービス開発、執筆・講演・ワークショップ。
              </dd>
            </div>
            <div className="bg-night/90 p-6">
              <dt className="text-xs font-semibold tracking-[0.2em] text-gold-bright">
                相談すると、次に分かること
              </dt>
              <dd className="mt-3 text-sm leading-7 text-white/90 md:text-base">
                AIに任せられる仕事と人が確かめる仕事の切り分け、最初に試す価値のある業務の候補。
              </dd>
            </div>
          </dl>
        </div>
      </section>

      {/* 2. 課題と解決 */}
      <Section
        id="problems"
        eyebrow="PROBLEM & APPROACH"
        title={
          <>
            <span className="ph">こんな状況では</span>
            <span className="ph">ありませんか？</span>
          </>
        }
        lead="お悩み、解決のしかた、実例の順にまとめました。近いものから読んでください。"
      >
        <ol className="grid gap-6 md:grid-cols-2">
          {pains.map((p, i) => (
            <li key={p.pain} className="flex flex-col border border-line bg-paper">
              <div className="relative aspect-[16/8] w-full bg-night">
                <Image
                  src={`/images/${p.img}.jpg`}
                  alt={p.alt}
                  fill
                  sizes="(min-width: 768px) 560px, 100vw"
                  className="object-cover object-[50%_30%]"
                />
              </div>
              <div className="flex flex-1 flex-col p-6 md:p-7">
                <p className="text-sm font-semibold text-gold">お悩み {i + 1}</p>
                <h3 className="mt-2 text-lg font-bold md:text-xl">{p.pain}</h3>
                <ul className="mt-4 space-y-1 text-sm text-ink-soft">
                  {p.situations.map((s) => (
                    <li key={s} className="hang">・{s}</li>
                  ))}
                </ul>
                <div className="mt-5 border-t border-line pt-4">
                  <p className="text-sm font-semibold text-gold">→ こう解決します</p>
                  <p className="mt-2 font-semibold">{p.fix}</p>
                  {p.note && <p className="mt-2 text-xs text-ink-mute">{p.note}</p>}
                </div>
                <ul className="mt-4 flex flex-wrap gap-2 text-xs" aria-label="関係する支援">
                  {p.support.map((s) => (
                    <li key={s} className="border border-line bg-cream px-2 py-1">{s}</li>
                  ))}
                </ul>
                <div className="mt-auto flex flex-wrap items-center gap-x-6 gap-y-1 pt-5 text-sm font-semibold text-gold">
                  <a
                    href={p.action.href}
                    {...(p.action.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="inline-flex min-h-11 items-center border border-gold px-4 hover:bg-gold hover:text-white"
                  >
                    {p.action.label}
                    <span className="sr-only">（{p.pain}{p.action.external ? "・新しいタブ" : ""}）</span>
                  </a>
                  <Link href={p.proof.href} className="inline-flex min-h-11 items-center underline underline-offset-4">
                    {p.proof.label}
                  </Link>
                </div>
              </div>
            </li>
          ))}
        </ol>
      </Section>

      {/* 3. 中核サービス */}
      <Section
        id="solutions"
        tone="paper"
        eyebrow="SOLUTIONS"
        title="提供するサービス"
        lead="主役は2つです。どちらも「小さく試し、人が確かめ、続けられる形にする」ところまでを範囲にしています。"
      >
        <div className="grid gap-8 lg:grid-cols-2">
          <article className="border border-ink bg-cream p-8 md:p-10">
            <Image
              src="/images/sol-agent.jpg"
              alt="3人で1台のパソコンを囲んで話し合うイメージ"
              width={900}
              height={540}
              sizes="(min-width: 1024px) 480px, 100vw"
              className="mb-6 aspect-[5/3] w-full bg-night object-cover"
            />
            <p className="text-xs font-semibold tracking-[0.25em] text-gold">CORE 01</p>
            <h3 className="mt-3 text-xl font-bold md:text-2xl">
              AIエージェント・業務自動化の設計と実装
            </h3>
            <ul className="mt-6 space-y-3 text-ink-soft">
              <li className="hang">・業務の棚卸しと、AIに任せる範囲の見極め</li>
              <li className="hang">・エージェントと自動化フローの設計・実装</li>
              <li className="hang">・人の承認ポイントと、確認手順の組み込み</li>
              <li className="hang">・稼働後の検証と改善</li>
            </ul>
          </article>
          <article className="border border-ink bg-cream p-8 md:p-10">
            <Image
              src="/images/sol-web-v2.jpg"
              alt="ノートを取りながらパソコンに向かう人のイメージ"
              width={900}
              height={540}
              sizes="(min-width: 1024px) 480px, 100vw"
              className="mb-6 aspect-[5/3] w-full bg-night object-cover"
            />
            <p className="text-xs font-semibold tracking-[0.25em] text-gold">CORE 02</p>
            <h3 className="mt-3 text-xl font-bold md:text-2xl">
              Webサービス・プロダクト開発
            </h3>
            <ul className="mt-6 space-y-3 text-ink-soft">
              <li className="hang">・新規事業・社内ツールの試作から公開まで</li>
              <li className="hang">・Webサイト、LP、予約・問い合わせ導線の実装</li>
              <li className="hang">・既存の仕組みとAIをつなぐ連携開発</li>
              <li className="hang">・<a href="#web3" className="underline underline-offset-4">NFTなどWeb3の実装（下に詳しく）</a></li>
              <li className="hang">・公開後の保守と改善</li>
              <li className="hang">・公開前の安全点検（秘密情報・設定・部品の弱点）</li>
            </ul>
          </article>
        </div>
        <p className="mt-8 text-sm text-ink-soft">
          <span className="font-semibold text-ink">そのほか：</span>
          企業向けのAI導入・開発相談、Kindle出版の伴走、執筆、講演、ワークショップも受け付けています。
        </p>
      </Section>

      <Autonomy />

      <Web3Stack />

      {/* 情報漏えいへの備え */}
      <Section
        id="security"
        tone="paper"
        eyebrow="SECURITY"
        title={
          <>
            <span className="ph">お客様の個人情報を、</span>
            <span className="ph">漏らさないために。</span>
          </>
        }
        lead="情報が漏れると、原因の調査とお客様への説明に追われ、仕事が止まります。つくる前、公開する前、公開したあとの3つの時点で確かめます。"
      >
        <ol className="grid gap-6 md:grid-cols-3">
          {security.map((s, i) => (
            <li key={s.t} className="border border-line bg-cream p-7">
              <Icon name={s.icon} className="mb-4 h-10 w-10 text-gold" />
              <p className="text-sm font-semibold text-gold">時点 {i + 1}</p>
              <h3 className="mt-1 text-xl font-bold">{s.t}</h3>
              <p className="mt-2 text-sm text-ink-soft">{s.d}</p>
              <ul className="mt-4 space-y-2 border-t border-line pt-4 text-sm">
                {s.items.map((x) => (
                  <li key={x} className="hang">・{x}</li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
        <div className="mt-8 flex gap-4 border-l-4 border-gold bg-cream p-6">
          <Icon name="shield" className="h-8 w-8 shrink-0 text-gold" />
          <p className="text-sm text-ink-soft">
            不正アクセスによる漏えいや、1,000人を超える漏えいなどが起きた場合（そのおそれを含む）、事業者には個人情報保護委員会への報告と、本人への通知が求められます（
            <a
              href="https://www.ppc.go.jp/personalinfo/legal/leakAction/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-gold underline underline-offset-4"
            >
              個人情報保護委員会の案内<span className="sr-only">（新しいタブ）</span>
            </a>
            ）。
          </p>
        </div>
        <p className="mt-4 text-xs text-ink-mute">
          対応するのは、設定・コード・部品・権限の確認と修正です。攻撃を伴う診断（ペネトレーションテスト）、認証の取得支援、法律上の判断は含みません。
        </p>
        <a
          href="#contact"
          className="mt-6 inline-flex min-h-11 items-center bg-gold px-5 text-sm font-semibold text-white"
        >
          自社の情報の守り方を相談する
        </a>
      </Section>

      {/* 4. 実装と成果 */}
      <Section
        id="work"
        eyebrow="WORK"
        title="実装してきたもの（一部）"
        lead="考えるだけで終わらせず、動く形にしてきた実物です。種別を分けて載せています。くわしくは実績ページへ。"
      >
        <div className="grid gap-6 md:grid-cols-3">
          <article className="flex flex-col border border-line bg-paper p-7">
            <p className="inline-block self-start border border-gold px-2 py-0.5 text-xs font-semibold text-gold">
              ハッカソン提出物
            </p>
            <Image src="/images/ethglobal.png" alt="ETHGlobal" width={334} height={90} className="mt-5 h-9 w-auto self-start" />
            <h3 className="mt-4 text-xl font-bold">ReleaseKey</h3>
            <p className="mt-2 text-sm text-ink-mute">ETHGlobal Tokyo 2026（チーム出場）</p>
            <p className="mt-4 flex-1 text-ink-soft">
              AIは準備し、公開は人が決める。AIと人の承認設計を形にしたプロダクトです。
              <AlexaCredit end="共に出場しました。" />
            </p>
          </article>
          <article className="flex flex-col border border-line bg-paper p-7">
            <p className="inline-block self-start border border-gold px-2 py-0.5 text-xs font-semibold text-gold">
              ハッカソン提出物
            </p>
            <BrandMark brand="zenn" className="mt-5" />
            <h3 className="mt-4 text-xl font-bold">Engawa（縁側）</h3>
            <p className="mt-2 text-sm text-ink-mute">Next.js / Cloud Run</p>
            <p className="mt-4 flex-1 text-ink-soft">
              支援の「引き継ぎ」を扱うツール。第5回 Agentic AI Hackathon with Google Cloud に提出しました。窓口ごとに何度も同じ説明をする手間を省き、行政、病院、支援者、お客様の問題解決を速くすることを目指しています。
            </p>
            <a
              href={ENGAWA_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex min-h-11 items-center text-sm font-semibold text-gold underline underline-offset-4"
            >
              Zennで作品ページを見る<span className="sr-only">（Engawa・新しいタブ）</span>
            </a>
          </article>
          <article className="flex flex-col border border-line bg-paper p-7">
            <p className="inline-block self-start border border-gold px-2 py-0.5 text-xs font-semibold text-gold">
              自社プロダクト・公開プロジェクト
            </p>
            <FlowFigure steps={LINE_FLOW} className="mt-5" />
            <BrandMark brand="line" className="mt-5" />
            <h3 className="mt-4 text-xl font-bold">LINE配信の自動化基盤</h3>
            <p className="mt-2 text-sm text-ink-mute">Cloudflare Workers + D1</p>
            <p className="mt-4 flex-1 text-ink-soft">
              OSSをベースに拡張し、本番で稼働させています。{LINE_SUPPORT}
            </p>
          </article>
        </div>
        <p className="mt-8 text-sm text-ink-soft">
          現在、公開許可のある顧客の導入事例は掲載していません。掲載できるものが整い次第、実績ページに追加します。
        </p>
        <div className="mt-6">
          <PageCta href="/proof" tone="ghost-light">
            実績をすべて見る
          </PageCta>
        </div>
      </Section>

      <OwnSystems />

      {/* 技術スタック */}
      <Section
        id="stack"
        tone="night"
        eyebrow="TECH STACK"
        title="使っている技術"
        lead="課題に合わせて選びます。すべてを使うわけではありません。"
      >
        <TechStack />
      </Section>

      {/* 自社のプロダクトの一例 */}
      <Section
        id="ventures"
        eyebrow="VENTURES & WORKS"
        title="自社のプロダクトの一例"
      >
        <div className="grid gap-6 md:grid-cols-3">
          <article className="relative flex flex-col border border-line bg-paper p-6 transition-colors hover:border-gold">
            <Image
              src="/images/aila-fighters.jpg"
              alt="A.I.L.A. FIGHTERSのタイトル画面"
              width={900}
              height={563}
              sizes="(min-width: 768px) 320px, 100vw"
              className="mb-5 aspect-[4/3] w-full bg-night object-cover"
            />
            <p className="text-xs font-semibold tracking-[0.2em] text-gold">BROWSER GAME</p>
            <h3 className="mt-3 text-xl font-bold">A.I.L.A. FIGHTERS</h3>
            <p className="mt-3 flex-1 text-ink-soft">ブラウザで遊べる3D格闘ゲーム。社会課題の象徴と向き合い、倒すのではなく解きほぐします。</p>
            <a
              href={GAME_DEMO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex min-h-11 items-center text-sm font-semibold text-gold underline underline-offset-4 after:absolute after:inset-0"
            >
              ブラウザで遊ぶ（英語版・PC向け）<span className="sr-only">（A.I.L.A. FIGHTERS・新しいタブ）</span>
            </a>
          </article>
          <article className="relative flex flex-col border border-line bg-paper p-6 transition-colors hover:border-gold">
            <Image
              src="/images/planetarium.jpg"
              alt="星空を指さす二人の後ろ姿"
              width={900}
              height={502}
              sizes="(min-width: 768px) 320px, 100vw"
              className="mb-5 aspect-[4/3] w-full bg-night object-cover"
            />
            <p className="text-xs font-semibold tracking-[0.2em] text-gold">MUSIC ALBUM</p>
            <h3 className="mt-3 text-xl font-bold">PLANETARIUM</h3>
            <p className="mt-3 flex-1 text-ink-soft">生成AIと協働してつくった音楽アルバムです。</p>
            <a
              href={PLANETARIUM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex min-h-11 items-center text-sm font-semibold text-gold underline underline-offset-4 after:absolute after:inset-0"
            >
              作品ページを開く<span className="sr-only">（PLANETARIUM・新しいタブ）</span>
            </a>
          </article>
          <article className="relative flex flex-col border border-line bg-paper p-6 transition-colors hover:border-gold">
            <Image
              src="/images/touka-no-akari.jpg"
              alt="アルバム『冬空の灯』のジャケット。雪原に置かれた一つのランタン"
              width={900}
              height={900}
              sizes="(min-width: 768px) 320px, 100vw"
              className="mb-5 aspect-[4/3] w-full bg-night object-cover"
            />
            <p className="text-xs font-semibold tracking-[0.2em] text-gold">MUSIC ALBUM</p>
            <h3 className="mt-3 text-xl font-bold">冬空の灯</h3>
            <p className="mt-3 flex-1 text-ink-soft">田前 秀樹の音楽アルバム（Touka no Akari）。</p>
            <a
              href={TOUKA_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex min-h-11 items-center text-sm font-semibold text-gold underline underline-offset-4 after:absolute after:inset-0"
            >
              作品ページを開く<span className="sr-only">（冬空の灯・新しいタブ）</span>
            </a>
          </article>
          <article className="relative flex flex-col border border-line bg-paper p-6">
            <Image
              src="/images/hais-card.jpg"
              alt="HAISの紹介ページにある、顔の解析をイメージした画像"
              width={848}
              height={635}
              sizes="(min-width: 768px) 320px, 100vw"
              className="mb-5 aspect-[4/3] w-full bg-night object-cover"
            />
            <p className="text-xs font-semibold tracking-[0.2em] text-gold">HYPER ASSET INTEGRITY SYSTEM</p>
            <h3 className="mt-3 text-xl font-bold">HAIS（命の家計簿）</h3>
            <p className="mt-3 flex-1 text-ink-soft">声などから、見えにくい痛みや負担を記録できるデータにすることを目指す仕組みです。医療上の診断を行うものではありません。</p>
            <ul className="mt-3">
              <li>
                <a
                  href={HAIS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center text-sm font-semibold text-gold underline underline-offset-4"
                >
                  HAISの紹介ページを見る<span className="sr-only">（HAIS（命の家計簿）・新しいタブ）</span>
                </a>
              </li>
              <li>
                <a
                  href={HAIS_VOICE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center text-sm font-semibold text-gold underline underline-offset-4"
                >
                  声の解析画面（パスワードが必要です）<span className="sr-only">（HAIS（命の家計簿）・新しいタブ）</span>
                </a>
              </li>
            </ul>
          </article>
          <article className="relative flex flex-col border border-line bg-paper p-6">
            <Image
              src="/images/soluna.jpg"
              alt="SOLUNAの紹介ページの画面"
              width={1200}
              height={800}
              sizes="(min-width: 768px) 320px, 100vw"
              className="mb-5 aspect-[4/3] w-full bg-night object-cover"
            />
            <p className="text-xs font-semibold tracking-[0.2em] text-gold">WEB3 CARE TOKEN</p>
            <h3 className="mt-3 text-xl font-bold">SOLUNA</h3>
            <p className="mt-3 flex-1 text-ink-soft">経済的に評価されにくいケアの価値を、記録し、循環させることを目指すWeb3のケアトークンです。投資の勧誘ではありません。</p>
            <ul className="mt-3">
              <li>
                <a
                  href={SOLUNA_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center text-sm font-semibold text-gold underline underline-offset-4"
                >
                  SOLUNAのページを見る<span className="sr-only">（SOLUNA・新しいタブ）</span>
                </a>
              </li>
              <li>
                <a
                  href={SOLUNA_CLAIM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center text-sm font-semibold text-gold underline underline-offset-4"
                >
                  ケアトークンのテスター向け受け取りページ<span className="sr-only">（SOLUNA・新しいタブ）</span>
                </a>
              </li>
            </ul>
          </article>
          <article className="relative flex flex-col border border-line bg-paper p-6">
            <Image
              src="/images/nft-works.jpg"
              alt="PROJECT: Re-VERSEのNFT作品4点"
              width={900}
              height={900}
              sizes="(min-width: 768px) 320px, 100vw"
              className="mb-5 aspect-[4/3] w-full bg-night object-contain"
            />
            <p className="text-xs font-semibold tracking-[0.2em] text-gold">NFT</p>
            <h3 className="mt-3 text-xl font-bold">NFT・デジタル作品</h3>
            <p className="mt-3 flex-1 text-ink-soft">
              作品をNFTとして扱い、3D空間で展示する取り組みです。あなたの中にある、まだ言葉になっていないイメージを、書道8段の審美眼で、感情に訴える表現に変えていきます。
            </p>
            <ul className="mt-3">
              <li>
                <a
                  href={NFT_COLLECTION_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center text-sm font-semibold text-gold underline underline-offset-4"
                >
                  OpenSeaで作品を見る<span className="sr-only">（NFT・デジタル作品・新しいタブ）</span>
                </a>
              </li>
              <li>
                <a
                  href={NFT_GALLERY_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center text-sm font-semibold text-gold underline underline-offset-4"
                >
                  3Dの展示空間に入る<span className="sr-only">（NFT・デジタル作品・新しいタブ）</span>
                </a>
              </li>
            </ul>
          </article>
        </div>
        <div className="mt-10 border border-line bg-paper p-4 md:p-6">
          <h3 className="text-xl font-bold md:text-2xl">
            <span className="ph">社会課題の象徴を、</span>
            <span className="ph">3Dで動くキャラクターと</span>
            <span className="ph">ゲームに。</span>
          </h3>
          <p className="mt-3 max-w-3xl text-ink-soft">
            社会課題と聞くと、人は身構えて、難しいものだと感じがちです。だから、解決へのハードルを下げるために、エンターテインメントの力で社会に訴えかけます。
          </p>
          <p className="mt-3 max-w-3xl text-ink-soft">
            A.I.L.A. FIGHTERSでは、社会課題を敵の「人」ではなく象徴として描き、倒すのではなく解きほぐします。この象徴たちを、3Dで動くキャラクターのIP（知的財産）へと、今まさに育てています。
          </p>
          <div className="mt-6">
            <SocialSymbols />
          </div>
          <a
            href={GAME_DEMO_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex min-h-11 items-center bg-gold px-5 text-sm font-semibold text-white"
          >
            ブラウザで遊ぶ（英語版・PC向け）<span className="sr-only">（A.I.L.A. FIGHTERS・新しいタブ）</span>
          </a>
        </div>
      </Section>

      {/* 5. 信頼の根拠 */}
      <Section
        id="trust"
        tone="paper"
        eyebrow="TRUST"
        title="確認できる経歴と公開物"
        lead="数字や肩書きは、公開されている資料か、自社の記録にもとづくものを載せています。"
      >
        <ul className="grid gap-px overflow-hidden border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
          <li className="bg-cream p-6">
            <div className="mb-4 flex h-14 items-center border-b border-line pb-4">
              <p className="text-xs font-semibold tracking-[0.25em] text-ink-mute">経験</p>
            </div>
            <p className="text-3xl font-bold text-gold">13年</p>
            <p className="mt-2 text-sm text-ink-soft">Web開発・制作の経験</p>
          </li>
          <li className="bg-cream p-6 lg:col-span-2">
            <div className="mb-4 flex h-14 items-center border-b border-line pb-4">
              <p className="text-xs font-semibold tracking-[0.25em] text-ink-mute">創業</p>
            </div>
            <p className="text-3xl font-bold text-gold">2019年12月</p>
            <p className="mt-2 text-sm text-ink-soft">株式会社Limelien（資本金500万円・資本準備金2,000万円）を創業し、2026年12月に退任。現在は Tech Noir Labs として活動</p>
          </li>
          <li className="bg-cream p-6">
            <div className="mb-4 flex h-14 items-center border-b border-line pb-4">
              <Image src="/images/oneship.png" alt="ソフトバンク ONE SHIP ビジネスパートナー" width={900} height={469} className="h-12 w-auto" />
            </div>
            <p className="text-sm text-ink-soft">株式会社Limelienとして、2020年11月にソフトバンク ONE SHIP に加盟</p>
          </li>
          <li className="bg-cream p-6">
            <div className="mb-4 flex h-14 items-center border-b border-line pb-4">
              <Image src="/images/logos/amazon.png" alt="Amazon" width={48} height={48} className="h-10 w-auto" />
            </div>
            <p className="text-3xl font-bold text-gold">9冊</p>
            <p className="mt-2 text-sm text-ink-soft">
              書籍を出版。『AIエージェント設計論』ほか（
              <a
                href={AMAZON_AUTHOR_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-gold underline underline-offset-4"
              >
                Amazon著者ページ<span className="sr-only">（新しいタブ）</span>
              </a>
              ）
            </p>
          </li>
          <li className="bg-cream p-6">
            <div className="mb-4 flex h-14 items-center border-b border-line pb-4">
              <Flags />
            </div>
            <p className="text-3xl font-bold text-gold">4か国</p>
            <p className="mt-2 text-sm text-ink-soft">
              初版『Re-Verse Civilization』の刊行国：日本・米国・中国・スペイン
            </p>
          </li>
          <li className="bg-cream p-6">
            <div className="mb-4 flex h-14 items-center border-b border-line pb-4">
              <Image src="/images/ethglobal.png" alt="ETHGlobal" width={334} height={90} className="h-8 w-auto" />
            </div>
            <p className="text-3xl font-bold text-gold">2026年9月</p>
            <p className="mt-2 text-sm text-ink-soft">ETHGlobal Tokyo 2026 にチームで出場</p>
          </li>
          <li className="bg-cream p-6">
            <div className="mb-4 flex h-14 items-center border-b border-line pb-4">
              <p className="text-xs font-semibold tracking-[0.25em] text-ink-mute">セミナー講師</p>
            </div>
            <p className="text-3xl font-bold text-gold">2026年11月</p>
            <p className="mt-2 text-sm text-ink-soft">
              「はじめての Claude Code 実演セミナー」（オンライン）で講師を担当
            </p>
          </li>
          <li className="bg-cream p-6">
            <div className="mb-4 flex h-14 items-center border-b border-line pb-4">
              <Image src="/images/logos/qiita.png" alt="Qiita" width={160} height={160} className="h-10 w-auto" />
            </div>
            <p className="text-3xl font-bold text-gold">186本</p>
            <p className="mt-2 text-sm text-ink-soft">
              Qiitaに公開した記事。2026年12月16日時点（
              <a
                href="https://qiita.com/Hideki_Tamae"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-gold underline underline-offset-4"
              >
                Qiita<span className="sr-only">（新しいタブ）</span>
              </a>
              ）
            </p>
          </li>
          <li className="bg-cream p-6">
            <div className="mb-4 flex h-14 items-center border-b border-line pb-4">
              <Image src="/images/logos/zenn.png" alt="Zenn" width={160} height={160} className="h-10 w-auto" />
            </div>
            <p className="text-3xl font-bold text-gold">48本</p>
            <p className="mt-2 text-sm text-ink-soft">
              Zennに公開した記事。ほかに本が2冊。2026年12月16日時点（
              <a
                href="https://zenn.dev/hideki_tamae"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-gold underline underline-offset-4"
              >
                Zenn<span className="sr-only">（新しいタブ）</span>
              </a>
              ）
            </p>
          </li>
          <li className="bg-cream p-6">
            <div className="mb-4 flex h-14 items-center border-b border-line pb-4">
              <Image src="/images/logos/note.png" alt="note" width={160} height={160} className="h-10 w-auto" />
            </div>
            <p className="text-3xl font-bold text-gold">302本</p>
            <p className="mt-2 text-sm text-ink-soft">
              noteに公開した記事。2026年12月16日時点（
              <a
                href={NOTE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-gold underline underline-offset-4"
              >
                note<span className="sr-only">（新しいタブ）</span>
              </a>
              ）
            </p>
          </li>
          <li className="bg-cream p-6">
            <div className="mb-4 flex h-14 items-center border-b border-line pb-4">
              <Image src="/images/logos/fukugyo.png" alt="複業先生" width={400} height={210} className="h-10 w-auto" />
            </div>
            <p className="text-2xl font-bold text-gold">高校生に講演</p>
            <p className="mt-2 text-sm text-ink-soft">
              <a
                href={FUKUGYO_SENSEI_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-gold underline underline-offset-4"
              >
                複業先生<span className="sr-only">（新しいタブ）</span>
              </a>
              で、高校生に向けて講演しています。講演先は<span className="whitespace-nowrap">熊本市立必由館高等学校</span>ほか。
            </p>
          </li>
          <li className="bg-cream p-6 lg:col-span-2">
            <div className="mb-4 flex h-14 items-center border-b border-line pb-4">
              <p className="text-xs font-semibold tracking-[0.25em] text-ink-mute">音楽配信</p>
            </div>
            <p className="text-3xl font-bold text-gold">70,768回</p>
            <p className="mt-2 text-sm text-ink-soft">
              累計の音楽配信再生数。これまでの配信作品は、世界22の国と地域で再生されました。
            </p>
          </li>
          <li className="bg-cream p-6">
            <div className="mb-4 flex h-14 items-center border-b border-line pb-4">
              <span className="bg-night px-3 py-2"><Image src="/images/logos/borderless.png" alt="ボーダレス・ジャパン" width={300} height={35} className="h-4 w-auto" /></span>
            </div>
            <p className="text-2xl font-bold text-gold">審査員特別賞</p>
            <p className="mt-2 text-sm text-ink-soft">
              ジャパンソーシャルビジネスサミット<span className="whitespace-nowrap">（第2回）</span>で受賞（
              <a
                href={JSBS_AWARD_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-gold underline underline-offset-4"
              >
                主催者のページ<span className="sr-only">（新しいタブ）</span>
              </a>
              ）
            </p>
          </li>
          <li className="bg-cream p-6 sm:col-span-2 lg:col-span-1">
            <div className="mb-4 flex h-14 items-center border-b border-line pb-4">
              <p className="text-xs font-semibold tracking-[0.25em] text-ink-mute">掲載</p>
            </div>
            <p className="text-2xl font-bold text-gold">メディア掲載</p>
            <p className="mt-2 text-sm text-ink-soft">
              NEO HILLS JAPAN
            </p>
          </li>
          <li className="bg-cream p-6 sm:col-span-2 lg:col-span-4">
            <div className="mb-4 flex h-14 items-center border-b border-line pb-4">
              <Image src="/images/logos/google.png" alt="Google" width={64} height={64} className="h-10 w-10" />
            </div>
            <p className="text-2xl font-bold text-gold">検索SEO1位</p>
            <p className="mt-2 text-sm text-ink-soft">
              <span className="ph">「ACEs ヤングケアラー」のGoogle検索で、</span>
              <span className="ph">当事者として書いたnote記事が、</span>
              <span className="ph">検索結果の先頭に表示されています</span>
              <span className="ph">（AIによる概要を除く。2026年12月16日時点）。</span>
              <a
                href={ACES_ARTICLE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center font-semibold text-gold underline underline-offset-4"
              >
                記事を読む<span className="sr-only">（新しいタブ）</span>
              </a>
              <Link href="/proof#own" className="ml-4 inline-flex min-h-11 items-center font-semibold text-gold underline underline-offset-4">
                検索画面を見る
              </Link>
            </p>
          </li>
          <li className="bg-cream p-6 sm:col-span-2 lg:col-span-4">
            <h3 className="text-base font-bold">音楽の配信先（TuneCore Japan経由）</h3>
            <MusicStores />
          </li>
        </ul>
      </Section>

      {/* 6. Founder */}
      <Section
        id="founder"
        eyebrow="FOUNDER"
        title="開発者：田前 秀樹"
      >
        <div className="grid items-start gap-10 md:grid-cols-[200px_1fr]">
          <Image
            src="/images/founder.jpg"
            alt="田前 秀樹のポートレート"
            width={320}
            height={320}
            className="h-44 w-44 rounded-sm border border-line object-cover md:h-48 md:w-48"
          />
          <div>
            <p className="text-sm font-semibold tracking-[0.15em] text-gold">
              AIエンジニア ／ 起業家 ／ Artist
            </p>
            <p className="mt-4 max-w-2xl text-ink-soft md:text-lg">
              AIエージェントの設計・実装が専門です。AIが自分で動き続ける仕組み（ハーネス／ループ）まで落とし込み、人が確かめられる形で渡します。企画・設計・開発・制作・マーケティングまで、分野をまたいで実装できることが強みです。
            </p>
            <ul className="mt-5 flex flex-wrap gap-2 text-sm" aria-label="公開している実績">
              {["著書9冊（2026年12月時点）", "Qiita・Zenn・noteで発信", "ETHGlobal Tokyo 2026 出場", "音楽配信の累計再生 70,768回（2026年12月時点）"].map((f) => (
                <li key={f} className="border border-line bg-paper px-3 py-1">{f}</li>
              ))}
            </ul>
            <p className="mt-6">
              <Link
                href="/company"
                className="inline-flex min-h-11 items-center font-semibold text-gold underline underline-offset-4"
              >
                プロフィールと考え方を読む
              </Link>
            </p>
          </div>
        </div>
      </Section>

      {/* 7. Mission / Vision / Value */}
      <Section
        id="philosophy"
        tone="night"
        eyebrow="MISSION / VISION / VALUE"
        title="AIと共に、人の優しさと挑戦が報われる社会をつくる。"
        lead="一人ひとりがAIのチームを率い、人にしかできない仕事に力を注げる世界を目指しています。"
      >
        <ol className="grid gap-6 md:grid-cols-3">
          {values.map((v) => (
            <li key={v.no} className="border border-white/20 bg-night-2 p-7">
              <Icon name={v.icon} className="mb-3 h-8 w-8 text-gold-bright" />
              <p className="text-xs font-semibold tracking-[0.25em] text-gold-bright">
                {v.no}
              </p>
              <h3 className="mt-4 text-xl font-bold">{v.title}</h3>
              <p className="mt-4 text-white/85">{v.body}</p>
              <p className="mt-5 border-t border-white/15 pt-4 text-sm text-white/70">
                {v.proof}
              </p>
            </li>
          ))}
        </ol>
      </Section>

      {/* 8. 支援の進め方 */}
      <Section
        id="process"
        eyebrow="PROCESS"
        title="支援の進め方"
        lead="どの段階でも、任せる前に定義し、任せた後に確かめます。"
      >
        <Image
              src="/images/consult-v4.jpg"
              alt="担当者がタブレットを使い、相談者と笑顔で進め方を確かめているイメージ"
              width={1600}
              height={667}
              sizes="(min-width: 1152px) 1088px, 100vw"
              className="mb-8 aspect-[16/9] w-full bg-night object-cover md:aspect-[12/5]"
            />
        <ol className="grid gap-4 md:grid-cols-5">
          {steps.map((s, i) => (
            <li key={s.t} className="border border-line bg-paper p-6">
              <Icon name={s.icon} className="mb-3 h-8 w-8 text-gold" />
              <p className="text-sm font-semibold text-gold">STEP {i + 1}</p>
              <h3 className="mt-2 text-lg font-bold">{s.t}</h3>
              <p className="mt-3 text-sm text-ink-soft">{s.d}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Offers />

      {/* 9. 最後の相談CTA */}
      <section
        id="contact"
        className="on-dark bg-night px-5 py-20 text-white md:px-8 md:py-28"
      >
        <div className="mx-auto grid max-w-6xl items-start gap-10 lg:grid-cols-[1fr_380px]">
          <div>
          <p className="text-xs font-semibold tracking-[0.3em] text-gold-bright">CONTACT</p>
          <h2 className="mt-4 text-2xl font-bold md:text-4xl">
            <span className="ph">まずは{CONSULT_MINUTES}分、</span>
            <span className="ph">話を聞かせてください。</span>
          </h2>
          <ul className="mt-8 space-y-3 text-white/85 md:text-lg">
            <li className="hang">・形式：オンライン面談（{CONSULT_MINUTES}分・無料）</li>
            <li className="hang">・分かること：AIに任せられる仕事と人が確かめる仕事の切り分け、最初に試す業務の候補。</li>
            <li className="hang">・予約時に、いま解決したい「問い」を1つだけ書いていただきます。</li>
            <li className="hang">・相談のあとに、こちらから無理にお勧めすることはありません。</li>
          </ul>
          <div className="mt-10">
            <BookingCta>{CONSULT_MINUTES}分で導入余地を相談する（無料）</BookingCta>
          </div>

          <div className="mt-14 border-t border-white/15 pt-8">
            <p className="text-xs font-semibold tracking-[0.25em] text-gold-bright">
              対応範囲と責任
            </p>
            <ul className="mt-4 space-y-2 text-sm text-white/80 md:text-base">
              <li className="hang">・納品物：ソースコードと設計ドキュメントをお渡しします。</li>
              <li className="hang">・責任範囲：契約前に、対応範囲・納期・責任の所在を書面で確認します。</li>
              <li className="hang">・保守・改善：納品後の対応は、内容に応じて別途ご相談のうえ契約します。</li>
              <li className="hang">・情報の取り扱い：個人情報・機密情報は、相談時にお取り扱いの範囲を確認します。</li>
            </ul>
            <p className="mt-6 text-sm text-white/80">
              メールでのご相談：
              <a
                href="mailto:tamae@technoir-labs.net"
                className="ml-1 underline underline-offset-4 hover:text-gold-bright"
              >
                tamae@technoir-labs.net
              </a>
            </p>
          </div>
          </div>
          <figure className="lg:sticky lg:top-24">
            <Image
              src="/images/contact.jpg"
              alt="タブレットを手に、相談を迎える人のイメージ"
              width={900}
              height={672}
              sizes="(min-width: 1024px) 380px, 100vw"
              className="w-full"
            />
          </figure>
        </div>
      </section>
    </>
  );
}
