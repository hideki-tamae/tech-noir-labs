import Link from "next/link";
import Section from "./Section";

/* 検討の段階から、相談先を探すための整理。トップの5段階の進め方と対応させる。 */
const stages = [
  {
    no: "01",
    title: "課題を整理する",
    step: "進め方の「相談」「課題整理」",
    body: "業務の棚卸しと、AIに任せる範囲の見極め。",
    links: [
      { href: "/resources/ai-delegation", label: "AI委任診断" },
      { href: "/resources/ai-delegation-worksheet", label: "業務整理シート" },
    ],
  },
  {
    no: "02",
    title: "小さく試作・実装する",
    step: "進め方の「設計・試作」",
    body: "AIエージェント、自動化フロー、Webサービスの設計・開発。",
    links: [
      { href: "/services/ai-agent-automation", label: "AIエージェント・業務自動化" },
      { href: "/services/web-product-development", label: "Webサービス・プロダクト開発" },
    ],
  },
  {
    no: "03",
    title: "人が確認できる形で公開する",
    step: "進め方の「実装・確認」",
    body: "テスト、権限や承認手順、公開前の確認。",
    links: [
      { href: "/#autonomy", label: "人の監督の設計（HITL／HOTL／HOOTL）" },
      { href: "/#security", label: "情報漏えいへの備え" },
    ],
  },
  {
    no: "04",
    title: "運用し、改善する",
    step: "進め方の「運用・改善」",
    body: "保守、結果の確認、改善。講演・ワークショップなどのご相談もここから。",
    links: [
      { href: "/services/ai-agent-automation#operations", label: "運用・保守の扱い（AI）" },
      { href: "/services/web-product-development#operations", label: "運用・保守の扱い（Web）" },
    ],
  },
];

export default function StageGuide({ tone = "paper" }: { tone?: "paper" | "cream" }) {
  return (
    <Section
      id="stages"
      tone={tone}
      eyebrow="BY STAGE"
      title={
        <>
          <span className="ph">いまの段階から、</span>
          <span className="ph">相談先を探す。</span>
        </>
      }
      lead="ご依頼内容を選ぶための整理です。上のページの「支援の進め方」（相談→課題整理→設計・試作→実装・確認→運用・改善）と対応しています。"
    >
      <ol className="grid gap-5 md:grid-cols-2">
        {stages.map((s) => (
          <li key={s.no} className="flex flex-col border border-line bg-cream p-6 md:p-7">
            <p className="text-xs font-semibold tracking-[0.25em] text-gold">STAGE {s.no}</p>
            <h3 className="mt-2 text-xl font-bold">{s.title}</h3>
            <p className="mt-1 text-xs text-ink-mute">{s.step}</p>
            <p className="mt-3 flex-1 text-ink-soft">{s.body}</p>
            <ul className="mt-4 space-y-1 border-t border-line pt-3">
              {s.links.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="inline-flex min-h-11 items-center text-sm font-semibold text-gold underline underline-offset-4">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
      <p className="mt-6 text-sm text-ink-soft">
        講演・ワークショップ、Kindle出版の伴走、企業向けのAI導入・開発相談は、
        <Link href="/#contact" className="font-semibold text-gold underline underline-offset-4">無料相談</Link>
        からお知らせください。
      </p>
    </Section>
  );
}
