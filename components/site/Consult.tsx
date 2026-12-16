/* ご相談の領域。主に打ち出す3つと、専門領域の2つ。実績やお客様の声のようには書かない。 */
const main = [
  {
    title: "AI導入・AIエージェント構築",
    gain: "人の時間を、判断と対話に戻す。",
    asks: [
      "ChatGPTやClaudeを、自分の仕事にどう使えばよいか知りたい",
      "業務を効率化し、自社に合うAIツールと使い方を選びたい",
      "問い合わせ対応や調べもの、資料作成を任せる自社専用のAI社員がほしい",
      "複数のAIエージェントやn8nで、定型業務を自動化したい",
    ],
    scope: "業務の整理から、設計・実装・運用の改善まで。",
  },
  {
    title: "Webサイト・LP制作",
    gain: "魅力が伝わり、問い合わせにつながる場をつくる。",
    asks: [
      "新規事業やサービスのランディングページを作りたい",
      "自社のホームページを刷新したい",
      "商品やサービスの良さが、きちんと伝わるサイトにしたい",
      "企画から公開まで、一つの窓口で相談したい",
    ],
    scope: "企画・構成・デザイン・実装・公開まで。",
  },
  {
    title: "マーケティング・事業開発支援",
    gain: "作って終わりにせず、届いて選ばれるまで考える。",
    asks: [
      "頭の中にあるサービスや事業の案を、形にしたい",
      "集客の方法と戦略を、一緒に考えてほしい",
      "SNSやコンテンツでの発信を、立て直したい",
      "企画から販売までの導線づくりに、伴走してほしい",
    ],
    scope: "企画・検証・導線の設計と、必要な仕組みの開発まで。",
  },
];

const sub = [
  {
    title: "デジタルコンテンツ・クリエイティブ制作",
    asks: [
      "AIを活用して、書籍や電子書籍を作りたい",
      "自分の知識や経験を、商品になるコンテンツにしたい",
      "AIで音楽・画像・動画づくりを始めたい",
      "アイデアを、Webで公開できる形にしたい",
    ],
  },
  {
    title: "Web3・ブロックチェーン開発",
    asks: [
      "NFTなどのWeb3技術を使ったサービスを作りたい",
      "トークンやスマートコントラクトの仕組みを検討したい",
      "ブロックチェーンを自社の事業にどう使えるか相談したい",
    ],
    link: { href: "/#web3", label: "実装した技術と研究中の技術を見る" },
  },
];

export default function Consult() {
  return (
    <section id="examples" aria-labelledby="examples-h" className="border-t border-line py-14 md:py-20">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <h2 id="examples-h" className="text-2xl font-bold md:text-3xl">
          <span className="ph">アイデアや課題を、</span>
          <span className="ph">動く仕組みに。</span>
        </h2>
        <p className="mt-4 max-w-3xl text-ink-soft">
          まだ言葉がまとまっていなくても大丈夫です。事業の視点と技術の両方から整理し、企画・設計・開発・実装まで一緒に進めます。個人事業主、中小企業、スタートアップの経営者の方からのご相談をお待ちしています。
        </p>
        <ul className="mt-8 grid gap-6 lg:grid-cols-3">
          {main.map((m, i) => (
            <li key={m.title} className="flex flex-col border border-ink bg-paper p-6 md:p-7">
              <p aria-hidden="true" className="text-xs font-semibold tracking-[0.25em] text-gold">
                0{i + 1}
              </p>
              <h3 className="mt-2 text-xl font-bold">{m.title}</h3>
              <p className="mt-2 font-semibold text-gold">{m.gain}</p>
              <ul className="mt-5 flex-1 space-y-2 text-sm text-ink-soft">
                {m.asks.map((a) => (
                  <li key={a} className="hang">・{a}</li>
                ))}
              </ul>
              <p className="mt-5 border-t border-line pt-4 text-sm">
                <span className="block font-semibold">お引き受けする範囲</span>
                {m.scope}
              </p>
            </li>
          ))}
        </ul>
        <ul className="mt-6 grid gap-6 md:grid-cols-2">
          {sub.map((s) => (
            <li key={s.title} className="border border-line bg-paper p-6">
              <h3 className="font-bold">{s.title}</h3>
              <ul className="mt-3 space-y-1.5 text-sm text-ink-soft">
                {s.asks.map((a) => (
                  <li key={a} className="hang">・{a}</li>
                ))}
              </ul>
              {s.link && (
                <a href={s.link.href} className="mt-2 inline-flex min-h-11 items-center text-sm font-semibold text-gold underline underline-offset-4">
                  {s.link.label}
                </a>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
