import Section from "./Section";

/* 人とAIの役割分担の考え方。独自の呼び名で、規格や認証ではない。 */
const levels = [
  {
    no: "LEVEL 01",
    short: "HITL",
    name: "Human-in-the-Loop",
    title: "人が判断し、承認する",
    body: "AIが情報を分析して、提案や実行案をつくります。重要な処理は、人が承認してから実行します。",
    flow: [["AI", "分析・提案"], ["人", "承認"], ["AI", "実行"]],
    rise: "lg:mt-16",
  },
  {
    no: "LEVEL 02",
    short: "HOTL",
    name: "Human-on-the-Loop",
    title: "AIが実行し、人が監督する",
    body: "人はすべてに介在せず、記録・成果・異常を見守り、必要なときに止めたり直したりします。",
    flow: [["AI", "実行"], ["人", "監督"], ["人", "必要時に介入"]],
    rise: "lg:mt-8",
  },
  {
    no: "LEVEL 03",
    short: "HOOTL",
    name: "Human-out-of-the-Loop",
    title: "決めた範囲で、自律して運用する",
    body: "あらかじめ定めた権限・制約・安全条件の範囲で、AIが判断して実行します。人の責任と統治は残ります。",
    flow: [["人", "範囲を定義"], ["AI", "判断・実行"], ["人", "定期点検"]],
    rise: "lg:mt-0",
  },
];

const principles = [
  ["Safety", "安全性を最優先する"],
  ["Authority", "AIの権限を明確にする"],
  ["Autonomy", "業務に合う自律性を設計する"],
  ["Accountability", "人の責任と説明できる状態を確保する"],
];

const safeguards = [
  "AIごとの権限管理",
  "実行できる操作の制限",
  "金額・回数・時間の上限",
  "監査ログ",
  "異常の検知",
  "停止と巻き戻し",
  "人への引き上げ（エスカレーション）",
  "権限と成果の定期的な見直し",
  "個人情報・機密情報の保護",
];

export default function Autonomy() {
  return (
    <Section
      id="autonomy"
      tone="night"
      eyebrow="HUMAN-AI AUTONOMY ARCHITECTURE"
      title={
        <>
          <span className="ph">AIに任せる。</span>
          <span className="ph">人が監督する。</span>
          <span className="ph">そして、必要な</span>
          <span className="ph">介在だけを残す。</span>
        </>
      }
      lead="AIの自律性は、高ければよいわけではありません。業務のリスク、重要度、やり直せるかどうかに応じて、人が判断する領域、監督する領域、自律して運用する領域を設計します。"
    >
      <figure>
        <figcaption className="flex flex-wrap items-center justify-between gap-2 text-xs text-white/70">
          <span>人がその都度、判断する</span>
          <span aria-hidden="true" className="hidden h-px flex-1 bg-gradient-to-r from-white/20 to-gold-bright sm:block" />
          <span className="text-gold-bright">AIの自律性が高くなる →</span>
        </figcaption>
        <ol className="mt-4 grid items-start gap-4 lg:grid-cols-3">
          {levels.map((l) => (
            <li key={l.short} className={`border border-white/15 border-t-2 border-t-gold-bright bg-night-2 p-6 ${l.rise}`}>
              <p className="text-xs font-semibold tracking-[0.25em] text-white/60">{l.no}</p>
              <p className="mt-2 text-3xl font-bold text-gold-bright">{l.short}</p>
              <p className="text-xs text-white/60">{l.name}</p>
              <h3 className="mt-4 text-lg font-bold">{l.title}</h3>
              <p className="mt-2 text-sm text-white/80">{l.body}</p>
              <ol className="mt-5 flex items-stretch gap-1 text-center text-xs" aria-label="役割の流れ">
                {l.flow.map(([who, what], i) => (
                  <li key={what} className="flex flex-1 items-center gap-1">
                    {i > 0 && <span aria-hidden="true" className="text-white/40">›</span>}
                    <span className={`flex h-full flex-1 flex-col justify-center border px-1 py-2 ${who === "人" ? "border-gold-bright text-gold-bright" : "border-white/25 text-white/85"}`}>
                      <span className="font-bold">{who}</span>
                      <span>{what}</span>
                    </span>
                  </li>
                ))}
              </ol>
            </li>
          ))}
        </ol>
      </figure>
      <p className="mt-6 border-l-4 border-gold-bright pl-4 text-sm text-white/85">
        最初からすべてをHOOTLにはしません。実績・精度・安定性・リスクの評価に応じてHITLからHOTL、HOOTLへ移し、高リスクの業務はHITLのままにします。
      </p>
      <div className="mt-12 grid gap-10 lg:grid-cols-2">
        <div>
          <h3 className="text-lg font-bold">
            <span className="ph">4つの設計原則</span>
          </h3>
          <dl className="mt-4 divide-y divide-white/15 border-y border-white/15">
            {principles.map(([en, ja]) => (
              <div key={en} className="grid gap-1 py-3 sm:grid-cols-[9rem_1fr]">
                <dt className="text-sm font-semibold text-gold-bright">{en}</dt>
                <dd className="text-sm text-white/85">{ja}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div>
          <h3 className="text-lg font-bold">安全のために設計・実装するもの</h3>
          <ul className="mt-4 flex flex-wrap gap-2 text-sm">
            {safeguards.map((s) => (
              <li key={s} className="border border-white/20 px-3 py-1.5 text-white/85">{s}</li>
            ))}
          </ul>
          <p className="mt-4 text-xs text-white/60">
            Human-AI Autonomy Architecture（HAAA）は、Tech Noir Labs独自の設計の枠組みです。国際標準や認証規格ではありません。
          </p>
        </div>
      </div>
    </Section>
  );
}
