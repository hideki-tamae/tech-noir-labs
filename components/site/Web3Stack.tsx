/* Web3の対応範囲。実装・検証済みと、開発中・R&Dを分けて載せる。 */
const done: [string, string][] = [
  ["スマートコントラクト / トークン設計", "Solidity / ERC-20（ケアトークン等）・ERC-721（NFT）"],
  ["分散型アプリ（dApps）開発", "ウォレット連携（RainbowKit / wagmi / viem）、署名ベースのトークン受取機構"],
  ["本人確認・ID基盤", "World IDによる人間証明、ENS連携、パスキー対応ウォレット（JAW.id）"],
  ["稼働検証", "テストネット（Sepolia）にて動作確認済み"],
];

export default function Web3Stack() {
  return (
    <div id="web3" className="mt-8 scroll-mt-24 border border-ink bg-cream p-6 md:p-10">
      <h3 className="text-xl font-bold md:text-2xl">
        <span className="ph">Web3・</span>
        <span className="ph">ブロックチェーン</span>
        <span className="ph">実装</span>
      </h3>
      <p className="mt-3 max-w-3xl text-ink-soft">
        改ざんできないデータ管理や、感謝・貢献を価値に変えるトークンエコノミー、プライバシーを守った本人確認など、「信頼を仕組みで担保する」ための分散型システムを設計・実装しています。
      </p>
      <p className="mt-6 text-sm font-semibold text-gold">実装・検証済みの技術</p>
      <dl className="mt-3 grid gap-4 md:grid-cols-2">
        {done.map(([term, detail]) => (
          <div key={term} className="border border-line bg-paper p-5">
            <dt className="font-bold">{term}</dt>
            <dd className="mt-2 text-sm text-ink-soft">{detail}</dd>
          </div>
        ))}
      </dl>
      <p className="mt-6 text-sm font-semibold text-gold">開発中・R&amp;D領域</p>
      <p className="mt-2 text-sm text-ink-soft">
        IPFSによる分散型ストレージ保存、DID/VC（分散型ID・検証可能な証明）、ゼロ知識証明（ZKP）、DAO・DeFi・Layer&nbsp;2設計
      </p>
    </div>
  );
}
