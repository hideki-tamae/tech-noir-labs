/* Web3の対応範囲。コードで確かめられたものだけを「実装した技術」に置く。 */
const done: [string, string[]][] = [
  ["契約とトークン", ["Solidityのスマートコントラクト", "ERC-20（ケアトークン）", "ERC-721（NFT）"]],
  ["分散型アプリ（dApps）", ["ウォレット連携（RainbowKit・wagmi・viem）", "署名を使ったトークンの受け取り"]],
  ["本人確認とID", ["World IDによる人の確認", "ENSでの公開鍵の受け渡し", "パスキー対応ウォレット（JAW.id）"]],
];

export default function Web3Stack() {
  return (
    <div id="web3" className="mt-8 scroll-mt-24 border border-ink bg-cream p-6 md:p-10">
      <h3 className="text-xl font-bold md:text-2xl">
        <span className="ph">Web3・</span>
        <span className="ph">ブロックチェーンの</span>
        <span className="ph">実装</span>
      </h3>
      <p className="mt-3 max-w-3xl text-sm text-ink-soft">
        Web3は、データや権利を利用者自身が管理できるインターネットの構想です。ブロックチェーンがその土台で、NFTはその上で使う技術の一つです。
      </p>
      <p className="mt-6 text-sm font-semibold text-gold">実装した技術</p>
      <div className="mt-3 grid gap-4 md:grid-cols-3">
        {done.map(([title, items]) => (
          <div key={title} className="border border-line bg-paper p-5">
            <h4 className="font-bold">{title}</h4>
            <ul className="mt-3 space-y-1.5 text-sm text-ink-soft">
              {items.map((t) => (
                <li key={t} className="hang">・{t}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <dl className="mt-6 grid gap-4 text-sm md:grid-cols-2">
        <div>
          <dt className="font-semibold text-gold">開発中</dt>
          <dd className="mt-1 text-ink-soft">IPFSを使った分散型ストレージへの保存</dd>
        </div>
        <div>
          <dt className="font-semibold text-gold">これから研究する領域（実装実績はまだありません）</dt>
          <dd className="mt-1 text-ink-soft">分散型ID・検証可能な証明（DID／VC）、ゼロ知識証明、DAO、DeFi、Layer&nbsp;2、クロスチェーン</dd>
        </div>
      </dl>
      <p className="mt-5 text-xs text-ink-mute">ブロックチェーン上の動作確認は、テスト用のネットワーク（Sepolia）で行っています。</p>
    </div>
  );
}
