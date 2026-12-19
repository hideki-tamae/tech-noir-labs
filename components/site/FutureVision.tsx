import Section from "./Section";

/* 目指す姿と研究テーマ。稼働中の実績とは分けて載せる。 */
const steps = [
  ["HUMAN GOVERNANCE", "人が判断し、確認し、責任を持つ。"],
  ["AI AGENT OPERATIONS", "AIが業務・制作・開発・決済を支える。"],
  ["DIGITAL INFRASTRUCTURE", "AI・Web・Web3・スマートコントラクト・決済の基盤。"],
  ["VALUE CREATION", "コンテンツ、サービス、IP、デジタル資産の価値を生む。"],
] as const;
const themes = ["AI Agent Commerce", "Autonomous Payments", "Tokenized IP & Digital Assets", "Internet Capital Markets", "Cross-border Value Exchange"];
const safeguards = ["金額の上限", "人の承認条件", "異常の検知と報告", "必要最小限の権限"];

export default function FutureVision() {
  return (
    <Section
      id="vision"
      tone="night"
      eyebrow="AI-NATIVE COMPANY × AUTONOMOUS ECONOMY"
      title={<><span className="ph">人が判断し、</span><span className="ph">AIが実行する。</span></>}
      lead="ここから先は、私たちが目指す姿です。稼働している仕事と、これから研究・開発することを分けて載せています。"
    >
      <p className="text-sm font-bold tracking-[0.15em] text-gold-bright">1 HUMAN + 11 AI AGENTS</p>
      <ol className="mt-4 grid gap-3 md:grid-cols-4">
        {steps.map(([name, text], i) => (
          <li key={name} className="border border-white/15 bg-night-2 p-5">
            <p className="text-xs font-semibold text-gold-bright">{i + 1}</p>
            <h3 className="mt-2 text-sm font-bold tracking-[0.1em]">{name}</h3>
            <p className="mt-2 text-sm text-white/80">{text}</p>
          </li>
        ))}
      </ol>

      <div className="mt-10 border border-dashed border-white/30 p-6 md:p-8">
        <p className="inline-block border border-white/30 px-2 py-0.5 text-xs text-white/80">研究・構想中</p>
        <h3 className="mt-4 text-xl font-bold tracking-[0.1em] md:text-2xl">INTERNET CAPITAL MARKETS</h3>
        <p className="mt-1 text-sm text-gold-bright">Future Economic Infrastructure</p>
        <p className="mt-4 max-w-3xl text-white/80">AIエージェント、デジタル資産、プログラム可能な決済を組み合わせ、インターネット上で価値が流通する新しい経済活動の仕組みを研究しています。</p>
        <ul className="mt-5 flex flex-wrap gap-2 text-xs">
          {themes.map((x) => (
            <li key={x} className="border border-white/20 px-3 py-1.5">{x}</li>
          ))}
        </ul>
        <h4 className="mt-6 text-sm font-bold">決済を任せる前に決めること</h4>
        <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm text-white/80">
          {safeguards.map((x) => (
            <li key={x}>・{x}</li>
          ))}
        </ul>
        <p className="mt-5 text-xs text-white/60">提供中のサービスではありません。金融商品の販売や勧誘は行っていません。</p>
      </div>

      <div className="mt-12 text-center">
        <p className="text-xs font-semibold text-gold-bright">目指す姿</p>
        <p className="mt-3 text-xl font-bold md:text-2xl"><span className="ph">人間が判断し、</span><span className="ph">AIが実行し、</span><span className="ph">テクノロジーが価値を生み出し続ける。</span></p>
      </div>
    </Section>
  );
}
