/* 理念の言葉。トップと会社紹介で同じものを使う。 */
export const VALUES = [
  {
    no: "01",
    title: ["本質から考える。"],
    body: "表面的な要望だけでなく、その背景にある課題まで捉え、最適な解決策を考えます。",
  },
  {
    no: "02",
    title: ["構想を、", "実装する。"],
    body: "アイデアを企画で終わらせず、設計・開発・公開まで一貫して形にします。",
  },
  {
    no: "03",
    title: ["誠実に、", "成果と向き合う。"],
    body: "技術の可能性と限界を正しく見極め、品質と安全性に責任を持って、継続的な改善に取り組みます。",
  },
];

/* VISION と説明文。濃色の背景で使う。 */
export function Vision({ className = "" }: { className?: string }) {
  return (
    <div className={`border-l-2 border-gold-bright pl-5 md:pl-8 ${className}`}>
      <p className="text-xs font-semibold tracking-[0.3em] text-gold-bright">VISION</p>
      <p className="mt-3 text-xl font-bold leading-[1.6] text-gold-bright md:text-2xl">
        <span className="ph">テクノロジーで、</span>
        <span className="ph">人の可能性を解き放つ。</span>
      </p>
      <div className="mt-6 max-w-2xl space-y-4 text-base leading-[2] text-white/85 md:text-lg md:leading-[2]">
        <p>AIと人間の創造性を掛け合わせ、個人や組織が持つ可能性を、実際に動くサービスや仕組みへと変えていきます。</p>
        <p>AIエージェント、業務自動化、Webサービスの企画・設計・開発を通じて、新しい価値の創出を支援します。</p>
      </div>
    </div>
  );
}

export function ValueList({ tone }: { tone: "night" | "paper" }) {
  const dark = tone === "night";
  return (
    <ol className="grid gap-5 md:gap-6 lg:grid-cols-3">
      {VALUES.map((v) => (
        <li key={v.no} className={`border p-6 md:p-8 ${dark ? "border-white/20 bg-night-2" : "border-line bg-cream"}`}>
          <p className={`text-xs font-semibold tracking-[0.3em] ${dark ? "text-gold-bright" : "text-gold"}`}>VALUE {v.no}</p>
          <h3 className="mt-4 text-xl font-bold leading-[1.6] md:text-[1.375rem]">
            {v.title.map((t) => (
              <span key={t} className="ph">{t}</span>
            ))}
          </h3>
          <p className={`mt-4 text-base leading-[1.9] ${dark ? "text-white/80" : "text-ink-soft"}`}>{v.body}</p>
        </li>
      ))}
    </ol>
  );
}
