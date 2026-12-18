import Link from "next/link";
import PageHero from "./PageHero";
import Section from "./Section";
import Icon from "./Icon";
import { BookingCta, PageCta } from "./Cta";
import { STEPS } from "@/lib/process";
import { CONSULT_MINUTES } from "@/lib/site";

export type RelatedCase = { name: string; kind: string; note: string; href: string };
export type ServiceContent = {
  eyebrow: string;
  title: React.ReactNode;
  lead: string;
  forWhom: string[];
  offer: string[];
  scopeIn: string[];
  scopeOut: string[];
  deliverables: string[];
  clientProvides: string[];
  operations: React.ReactNode;
  cost: string[];
  faq: [string, string][];
  related: RelatedCase[];
  links: { href: string; label: string; note: string }[];
  other: { href: string; label: string };
};

const list = "space-y-2 text-ink-soft md:text-lg";

export default function ServicePage({ c }: { c: ServiceContent }) {
  return (
    <>
      <PageHero eyebrow={c.eyebrow} title={c.title} lead={c.lead}>
        <div className="flex flex-col gap-3 sm:flex-row">
          <BookingCta>{CONSULT_MINUTES}分で導入余地を相談する（無料）</BookingCta>
          <PageCta href="/resources">診断・資料・実例を見る</PageCta>
        </div>
      </PageHero>

      <Section id="for" tone="cream" eyebrow="FOR WHOM" title="こんな課題に向いています">
        <ul className={list}>
          {c.forWhom.map((t) => (
            <li key={t} className="hang">・{t}</li>
          ))}
        </ul>
      </Section>

      <Section id="offer" tone="paper" eyebrow="WHAT WE DO" title="支援の内容">
        <ul className={list}>
          {c.offer.map((t) => (
            <li key={t} className="hang">・{t}</li>
          ))}
        </ul>
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          <div className="border border-line bg-cream p-6">
            <h3 className="font-bold">作業の範囲に含むもの</h3>
            <ul className="mt-3 space-y-2 text-sm text-ink-soft">
              {c.scopeIn.map((t) => (
                <li key={t} className="hang">・{t}</li>
              ))}
            </ul>
          </div>
          <div className="border border-line bg-cream p-6">
            <h3 className="font-bold">含まないもの</h3>
            <ul className="mt-3 space-y-2 text-sm text-ink-soft">
              {c.scopeOut.map((t) => (
                <li key={t} className="hang">・{t}</li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      <Section id="deliverables" tone="cream" eyebrow="DELIVERABLES" title="お渡しするもの">
        <ul className={list}>
          {c.deliverables.map((t) => (
            <li key={t} className="hang">・{t}</li>
          ))}
        </ul>
      </Section>

      <Section id="process" tone="paper" eyebrow="PROCESS" title="進め方" lead="どの段階でも、任せる前に定義し、任せた後に確かめます。">
        <ol className="grid gap-4 md:grid-cols-5">
          {STEPS.map((s, i) => (
            <li key={s.t} className="border border-line bg-cream p-5">
              <Icon name={s.icon} className="mb-3 h-7 w-7 text-gold" />
              <p className="text-sm font-semibold text-gold">STEP {i + 1}</p>
              <h3 className="mt-1 text-lg font-bold">{s.t}</h3>
              <p className="mt-2 text-sm text-ink-soft">{s.d}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section id="client" tone="cream" eyebrow="WHAT WE ASK" title="ご用意いただくこと">
        <ul className={list}>
          {c.clientProvides.map((t) => (
            <li key={t} className="hang">・{t}</li>
          ))}
        </ul>
      </Section>

      <Section id="operations" tone="paper" eyebrow="OPERATIONS" title="運用・保守の扱い">
        <div className="max-w-3xl space-y-4 text-ink-soft md:text-lg">{c.operations}</div>
      </Section>

      <Section id="cost" tone="cream" eyebrow="COST" title="費用の決まり方">
        <ul className={list}>
          {c.cost.map((t) => (
            <li key={t} className="hang">・{t}</li>
          ))}
        </ul>
      </Section>

      <Section id="faq" tone="paper" eyebrow="FAQ" title="よくあるご質問">
        <div className="divide-y divide-line border-y border-line">
          {c.faq.map(([q, a]) => (
            <details key={q} className="group py-1">
              <summary className="flex min-h-12 cursor-pointer items-center justify-between gap-4 font-semibold">
                {q}
                <span aria-hidden="true" className="text-gold transition-transform group-open:rotate-45">＋</span>
              </summary>
              <p className="pb-4 text-ink-soft">{a}</p>
            </details>
          ))}
        </div>
      </Section>

      <Section
        id="related"
        tone="cream"
        eyebrow="RELATED WORKS"
        title="関連する公開実例"
        lead="いずれも、お客様への導入実績ではありません。区分を明記しています。"
      >
        <ul className="grid gap-4 md:grid-cols-2">
          {c.related.map((r) => (
            <li key={r.name} className="flex flex-col border border-line bg-paper p-6">
              <p className="inline-block self-start border border-gold px-2 py-0.5 text-xs font-semibold text-gold">{r.kind}</p>
              <h3 className="mt-3 text-lg font-bold">{r.name}</h3>
              <p className="mt-2 flex-1 text-sm text-ink-soft">{r.note}</p>
              <Link href={r.href} className="mt-3 inline-flex min-h-11 items-center text-sm font-semibold text-gold underline underline-offset-4">
                実績ページで詳しく見る
                <span className="sr-only">（{r.name}）</span>
              </Link>
            </li>
          ))}
        </ul>
        <ul className="mt-8 space-y-2 text-sm">
          {c.links.map((l) => (
            <li key={l.href} className="hang">
              ・<Link href={l.href} className="font-semibold text-gold underline underline-offset-4">{l.label}</Link>
              <span className="text-ink-soft">：{l.note}</span>
            </li>
          ))}
        </ul>
      </Section>

      <Section
        id="contact"
        tone="night"
        eyebrow="CONSULT"
        title={
          <>
            <span className="ph">まずは{CONSULT_MINUTES}分、</span>
            <span className="ph">話を聞かせてください。</span>
          </>
        }
        lead="オンライン面談（無料）です。相談のあとに、こちらから無理にお勧めすることはありません。"
      >
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <BookingCta>{CONSULT_MINUTES}分で導入余地を相談する（無料）</BookingCta>
          <Link href={c.other.href} className="inline-flex min-h-12 items-center text-white underline underline-offset-4 hover:text-gold-bright">
            {c.other.label}
          </Link>
        </div>
      </Section>
    </>
  );
}
