import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/site/PageHero";
import Section from "@/components/site/Section";
import ExtLink from "@/components/site/ExtLink";
import { BookingCta } from "@/components/site/Cta";
import { AI_DELEGATION_URL, CONSULT_MINUTES } from "@/lib/site";

export const metadata: Metadata = {
  title: "AI委任診断｜その仕事、AIに任せられますか。",
  description:
    "20問・約4分、登録不要。議事録・週報・返信・資料・社内説明・集計の6つの業務を仕分けし、最初にAIへ渡す1つと、その渡し方を示す無料の診断です。",
  alternates: { canonical: "/resources/ai-delegation" },
  openGraph: { url: "/resources/ai-delegation", title: "AI委任診断｜Tech Noir Labs" },
};

const tasks = ["議事録", "週報", "返信", "資料", "社内説明", "集計"];
const kinds = ["いますぐ任せられる", "下書きだけ任せる", "自分に残す"];

const steps = [
  { no: "01", t: "業務の棚卸し", d: "議事録・週報・返信・資料・社内説明・集計の6つを、繰り返しの多さと判断の重さで仕分けます。" },
  { no: "02", t: "渡す準備の確認", d: "前提の共有・環境と道具・検証・修正の仕組みの4点から、いま渡せる状態かを見ます。" },
  { no: "03", t: "最初の1つと手順", d: "最も渡しやすい業務を名指しし、その場で試せる3ステップを出します。" },
];

const cta =
  "inline-flex min-h-12 items-center justify-center bg-gold-bright px-6 py-3 text-center font-semibold text-night hover:bg-white";

export default function AiDelegationPage() {
  return (
    <>
      <PageHero
        eyebrow="AI DELEGATION CHECK"
        title={
          <>
            <span className="ph">AI委任診断：</span>
            <span className="ph">その仕事、</span>
            <span className="ph">AIに任せられますか。</span>
          </>
        }
        lead="20問・約4分。6つの業務を「いますぐ任せられる／下書きだけ任せる／自分に残す」に仕分けし、最初に渡す1つと、その渡し方まで出します。登録は不要です。"
      >
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <ExtLink href={AI_DELEGATION_URL} className={cta}>
            無料でAI委任診断を始める（約4分）
          </ExtLink>
          <Link href="/resources" className="inline-flex min-h-12 items-center text-white underline underline-offset-4 hover:text-gold-bright">
            リソース一覧へ戻る
          </Link>
        </div>
        <p className="mt-3 text-sm text-white/70">押すと、診断のページが新しいタブで開きます。</p>
      </PageHero>

      <Section id="facts" tone="cream" eyebrow="OVERVIEW" title="診断の概要">
        <dl className="grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
          {[
            ["質問数", "20問"],
            ["所要時間", "約4分"],
            ["登録", "不要（結果まで読めます）"],
            ["対象", "AIを仕事に取り入れたいが、何から任せてよいか決めきれない方"],
          ].map(([k, v]) => (
            <div key={k} className="bg-paper p-5">
              <dt className="text-sm font-semibold text-gold">{k}</dt>
              <dd className="mt-1">{v}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section id="learn" tone="paper" eyebrow="WHAT YOU LEARN" title="この診断で分かること" lead="6つの業務のうち、最初にAIへ渡しやすい仕事と、その渡し方です。">
        <ol className="grid gap-5 md:grid-cols-3">
          {steps.map((s) => (
            <li key={s.no} className="border border-line bg-cream p-6">
              <p className="text-3xl font-bold text-gold">{s.no}</p>
              <h3 className="mt-3 text-lg font-bold">{s.t}</h3>
              <p className="mt-2 text-ink-soft">{s.d}</p>
            </li>
          ))}
        </ol>
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          <div>
            <h3 className="font-bold">仕分けする6つの業務</h3>
            <ul className="mt-3 flex flex-wrap gap-2 text-sm">
              {tasks.map((t) => (
                <li key={t} className="border border-line bg-paper px-3 py-1.5">{t}</li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="font-bold">仕分けの3区分</h3>
            <ul className="mt-3 flex flex-wrap gap-2 text-sm">
              {kinds.map((t) => (
                <li key={t} className="border border-gold px-3 py-1.5 font-semibold text-gold">{t}</li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      <Section id="privacy" tone="cream" eyebrow="PRIVACY & LIMITS" title="回答の扱いと、結果の見かた">
        <ul className="max-w-3xl space-y-3 text-ink-soft md:text-lg">
          <li className="hang">・回答は、この端末のブラウザにのみ保存され、送信されません。結果まで、登録なしで読めます。（2026年12月18日に、診断のページで確認した内容です）</li>
          <li className="hang">・診断結果は、考えを整理するための目安です。点数や合否で、AI導入の効果を保証するものではありません。</li>
          <li className="hang">・高リスクの業務や、取り返しのつかない処理は、人が判断してください。</li>
        </ul>
        <div className="mt-8">
          <ExtLink href={AI_DELEGATION_URL} className={cta}>
            無料でAI委任診断を始める（約4分）
          </ExtLink>
        </div>
      </Section>

      <Section id="after" tone="paper" eyebrow="AFTER THE CHECK" title="診断のあとに">
        <ul className="grid gap-5 md:grid-cols-3">
          <li className="flex flex-col border border-line bg-cream p-6">
            <h3 className="font-bold">一つの業務を、チームで整理する</h3>
            <p className="mt-2 flex-1 text-sm text-ink-soft">診断で渡しやすいと分かった業務を、印刷できるシートで試行計画にします。</p>
            <Link href="/resources/ai-delegation-worksheet" className="mt-3 inline-flex min-h-11 items-center font-semibold text-gold underline underline-offset-4">業務整理シートを開く</Link>
          </li>
          <li className="flex flex-col border border-line bg-cream p-6">
            <h3 className="font-bold">自社で運用している実例を見る</h3>
            <p className="mt-2 flex-1 text-sm text-ink-soft">HubSpotの名刺フォローアップ、LINE配信、n8nなど。お客様への導入実績ではなく、自社の業務での運用です。</p>
            <Link href="/proof#own" className="mt-3 inline-flex min-h-11 items-center font-semibold text-gold underline underline-offset-4">実績ページの自社プロダクトを見る</Link>
          </li>
          <li className="flex flex-col border border-line bg-cream p-6">
            <h3 className="font-bold">{CONSULT_MINUTES}分、相談する（無料）</h3>
            <p className="mt-2 flex-1 text-sm text-ink-soft">診断の結果を持って、最初に試す業務を一緒に決めます。相談のあとに、こちらから無理にお勧めすることはありません。</p>
            <div className="mt-3">
              <BookingCta tone="ghost-light">{CONSULT_MINUTES}分で相談する（無料）</BookingCta>
            </div>
          </li>
        </ul>
      </Section>
    </>
  );
}
