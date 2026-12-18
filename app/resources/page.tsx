import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/site/PageHero";
import Section from "@/components/site/Section";
import ExtLink from "@/components/site/ExtLink";
import FlowFigure from "@/components/site/FlowFigure";
import StageGuide from "@/components/site/StageGuide";
import { BookingCta, PageCta } from "@/components/site/Cta";
import { HUBSPOT_FLOW, LINE_FLOW, N8N_FLOW } from "@/lib/flows";
import {
  AI_DELEGATION_URL,
  AMAZON_AUTHOR_URL,
  CONSULT_MINUTES,
  NOTE_URL,
  QIITA_URL,
  ZENN_BOOK_URL,
  ZENN_URL,
} from "@/lib/site";

export const metadata: Metadata = {
  title: "リソース｜AIに任せる仕事を、診断・資料・実例から考える",
  description:
    "何から任せるかを考える無料のAI委任診断、印刷できる業務整理シート、自社で運用している実装例、考え方を読める書籍・記事をまとめました。",
  alternates: { canonical: "/resources" },
  openGraph: { url: "/resources", title: "リソース｜Tech Noir Labs" },
};

/* 実例は /proof の記載と同じ事実だけを使う。顧客への導入実績ではない。 */
const cases = [
  {
    kind: "自社業務で運用",
    name: "HubSpot 名刺フォローアップ自動化",
    flow: HUBSPOT_FLOW,
    rows: [
      ["業務・背景", "名刺交換のあとの企業の下調べと、お礼の連絡。"],
      ["作ったもの・担当範囲", "名刺情報から企業調査、お礼メールの下書き作成、HubSpotへの書き戻しまでを行う仕組み。設計・実装。"],
      ["人の確認ポイント", "メールは送信せず、下書きを人が確認してから使う。"],
      ["確認できる結果", "自社の営業業務で稼働中。"],
      ["制約・状態", "お客様への導入ではなく、自社業務での運用です。"],
    ],
  },
  {
    kind: "本番稼働",
    name: "LINE配信の自動化基盤",
    flow: LINE_FLOW,
    rows: [
      ["業務・背景", "登録してくれた方へ、次のご案内を順番に届ける。"],
      ["作ったもの・担当範囲", "OSSをベースに拡張した配信基盤（Cloudflare Workers + D1）。友だち登録、自動返信、特典のお届け、反応を見た改善まで。"],
      ["確認できる結果", "本番で稼働中。"],
      ["制約・状態", "自社のLINE公式アカウントでの運用です。お客様への導入ではありません。"],
    ],
  },
  {
    kind: "自社業務で運用",
    name: "n8nによる業務自動化ワークフロー",
    flow: N8N_FLOW,
    rows: [
      ["業務・背景", "定型の連絡と整理の作業。"],
      ["作ったもの・担当範囲", "予定やきっかけから自動で整理し、連絡を準備するワークフロー。設計・運用。"],
      ["人の確認ポイント", "最後に、人が確認する。"],
      ["確認できる結果", "自社の業務で運用中。"],
      ["制約・状態", "お客様への導入ではなく、自社業務での運用です。"],
    ],
  },
];

const reading = [
  { title: "書籍『AIエージェント設計論』", body: "AIエージェントの設計の考え方をまとめた書籍。Amazonの著者ページから探せます。", href: AMAZON_AUTHOR_URL, next: "Amazonの著者ページが新しいタブで開きます" },
  { title: "実践編 — 理論を、動くコードにする", body: "設計の考え方を、手を動かして確かめるための本。Zennで公開しています。", href: ZENN_BOOK_URL, next: "Zennが新しいタブで開きます" },
  { title: "人の監督の設計（HITL／HOTL／HOOTL）", body: "AIに任せる範囲と、人が監督する範囲を、業務のリスクに応じて設計する考え方。", href: "/#autonomy", next: "トップページの該当の欄へ移動します", internal: true },
  { title: "創業の原点と、大切にしていること", body: "なぜこの仕事をしているのか。代表の田前 秀樹が自分の言葉で書いています。", href: "/company#story", next: "会社紹介ページへ移動します", internal: true },
];

const card = "flex flex-col border border-line bg-paper p-6 md:p-7";

export default function ResourcesPage() {
  return (
    <>
      <PageHero
        eyebrow="RESOURCES"
        title={
          <>
            <span className="ph">AIに任せる仕事を、</span>
            <span className="ph">診断・資料・実例から考える</span>
          </>
        }
        lead="何から任せるかを考える診断、現場で使える整理シート、実装例をまとめました。まずは登録不要の診断から試せます。"
      />

      <Section
        id="diagnosis"
        tone="cream"
        eyebrow="STEP 1"
        title="まず、診断する"
        lead="おすすめは、登録なしで4分ほどで終わるAI委任診断です。"
      >
        <article className="border-2 border-gold bg-paper p-6 md:p-10">
          <p className="inline-block border border-gold px-2 py-0.5 text-xs font-semibold text-gold">おすすめ・無料</p>
          <h3 className="mt-4 text-2xl font-bold md:text-3xl">AI委任診断</h3>
          <p className="mt-2 text-lg font-semibold">その仕事、AIに任せられますか。</p>
          <dl className="mt-6 grid gap-4 border-y border-line py-5 sm:grid-cols-2">
            <div>
              <dt className="text-sm font-semibold text-gold">対象</dt>
              <dd className="text-ink-soft">AIを仕事に取り入れたいが、何から任せてよいか決めきれない方。</dd>
            </div>
            <div>
              <dt className="text-sm font-semibold text-gold">所要時間</dt>
              <dd className="text-ink-soft">約4分（20問）</dd>
            </div>
            <div>
              <dt className="text-sm font-semibold text-gold">登録</dt>
              <dd className="text-ink-soft">不要。結果まで、そのまま読めます。</dd>
            </div>
            <div>
              <dt className="text-sm font-semibold text-gold">分かること</dt>
              <dd className="text-ink-soft">議事録・週報・返信・資料・社内説明・集計の6つの業務の仕分け。最初に渡す1つと、その場で試せる3ステップ。</dd>
            </div>
          </dl>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
            <ExtLink
              href={AI_DELEGATION_URL}
              className="inline-flex min-h-12 items-center justify-center bg-gold-bright px-6 py-3 text-center font-semibold text-night hover:bg-night hover:text-white"
            >
              無料でAI委任診断を始める（約4分）
            </ExtLink>
            <Link href="/resources/ai-delegation" className="inline-flex min-h-12 items-center font-semibold text-gold underline underline-offset-4">
              診断の内容を、先に読む
            </Link>
          </div>
          <p className="mt-4 text-sm text-ink-soft">
            押すと、診断のページが新しいタブで開きます。回答はこの端末のブラウザにのみ保存され、送信されません。
          </p>
          <p className="mt-2 text-sm text-ink-mute">
            診断結果は目安です。高リスクの業務や、取り返しのつかない処理は、人が判断してください。
          </p>
        </article>
      </Section>

      <Section
        id="worksheet"
        tone="paper"
        eyebrow="STEP 2"
        title="業務を整理する"
        lead="診断で見えた業務を、チームで話し合い、試す計画にするためのシートです。"
      >
        <article className={card}>
          <p className="inline-block self-start border border-gold px-2 py-0.5 text-xs font-semibold text-gold">印刷できる・無料</p>
          <h3 className="mt-4 text-xl font-bold md:text-2xl">AI委任の業務整理シート</h3>
          <p className="mt-3 max-w-3xl text-ink-soft">
            一つの業務を選び、AIに任せる範囲と、人が確認する手順を書き出します。誤りが起きたときの止め方や、最初に試す範囲、最終承認者までを、A4で3枚ほどにまとめます。
          </p>
          <dl className="mt-5 grid gap-4 border-t border-line pt-4 md:grid-cols-3">
            <div>
              <dt className="text-sm font-semibold text-gold">診断との違い</dt>
              <dd className="text-sm text-ink-soft">診断は、6つの業務の仕分け。シートは、一つの業務を、チームで話し合って試行計画にするためのもの。</dd>
            </div>
            <div>
              <dt className="text-sm font-semibold text-gold">対象</dt>
              <dd className="text-sm text-ink-soft">AIに任せたい業務を一つ決めて、チームで検討したい方。</dd>
            </div>
            <div>
              <dt className="text-sm font-semibold text-gold">次に起きること</dt>
              <dd className="text-sm text-ink-soft">シートのページが開きます。ブラウザから、印刷またはPDF保存ができます。</dd>
            </div>
          </dl>
          <div className="mt-5">
            <PageCta href="/resources/ai-delegation-worksheet" tone="ghost-light">
              業務整理シートを開く
            </PageCta>
          </div>
        </article>
      </Section>

      <Section
        id="cases"
        tone="cream"
        eyebrow="STEP 3"
        title="実装をイメージする"
        lead="自社の業務で運用している仕組みです。お客様への導入実績ではありません。事実のうち、確認できる範囲だけを載せています。"
      >
        <ul className="grid gap-6 lg:grid-cols-3">
          {cases.map((c) => (
            <li key={c.name} className="flex flex-col border border-line bg-paper p-6">
              <p className="inline-block self-start border border-gold px-2 py-0.5 text-xs font-semibold text-gold">{c.kind}</p>
              <h3 className="mt-3 text-lg font-bold">{c.name}</h3>
              <FlowFigure steps={c.flow} className="mt-4" />
              <dl className="mt-4 divide-y divide-line text-sm">
                {c.rows.map(([k, v]) => (
                  <div key={k} className="py-3">
                    <dt className="font-semibold text-gold">{k}</dt>
                    <dd className="mt-1 text-ink-soft">{v}</dd>
                  </div>
                ))}
              </dl>
            </li>
          ))}
        </ul>
        <p className="mt-6 text-sm text-ink-soft">
          現在、公開許可のある顧客の導入事例は掲載していません。区分の説明と、ほかの実装物は
          <Link href="/proof#own" className="font-semibold text-gold underline underline-offset-4">実績ページ</Link>
          にあります。
        </p>
      </Section>

      <StageGuide tone="paper" />

      <Section
        id="reading"
        tone="cream"
        eyebrow="STEP 4"
        title="考え方を深める"
        lead="公開している書籍と、設計の考え方です。"
      >
        <ul className="grid gap-5 md:grid-cols-2">
          {reading.map((r) => (
            <li key={r.title} className={card}>
              <h3 className="text-lg font-bold">{r.title}</h3>
              <p className="mt-2 flex-1 text-ink-soft">{r.body}</p>
              <p className="mt-3 text-xs text-ink-mute">{r.next}</p>
              {r.internal ? (
                <Link href={r.href} className="mt-1 inline-flex min-h-11 items-center font-semibold text-gold underline underline-offset-4">
                  読む
                  <span className="sr-only">（{r.title}）</span>
                </Link>
              ) : (
                <ExtLink href={r.href} className="mt-1 inline-flex min-h-11 items-center font-semibold text-gold underline underline-offset-4">
                  読む
                  <span className="sr-only">（{r.title}）</span>
                </ExtLink>
              )}
            </li>
          ))}
        </ul>
        <p className="mt-6 text-sm text-ink-soft">
          技術記事は、
          <ExtLink href={QIITA_URL} className="font-semibold text-gold underline underline-offset-4">Qiita</ExtLink>
          、
          <ExtLink href={ZENN_URL} className="font-semibold text-gold underline underline-offset-4">Zenn</ExtLink>
          、
          <ExtLink href={NOTE_URL} className="font-semibold text-gold underline underline-offset-4">note</ExtLink>
          で公開しています。
        </p>
      </Section>

      <Section
        id="next"
        tone="night"
        eyebrow="NEXT STEP"
        title={
          <>
            <span className="ph">次の一歩は、</span>
            <span className="ph">{CONSULT_MINUTES}分の無料相談です。</span>
          </>
        }
        lead="診断やシートで見えたことを持って、そのまま相談できます。"
      >
        <ul className="space-y-2 text-white/85 md:text-lg">
          <li className="hang">・形式：オンライン面談（{CONSULT_MINUTES}分・無料）</li>
          <li className="hang">・分かること：AIに任せられる仕事と人が確かめる仕事の切り分け、最初に試す業務の候補。</li>
          <li className="hang">・相談のあとに、こちらから無理にお勧めすることはありません。</li>
        </ul>
        <div className="mt-8">
          <BookingCta>{CONSULT_MINUTES}分で導入余地を相談する（無料）</BookingCta>
        </div>
      </Section>
    </>
  );
}
