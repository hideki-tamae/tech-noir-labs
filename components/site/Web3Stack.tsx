import Web3Visual from "./Web3Visual";

/* Web3の対応範囲。実装・テストネット検証・開発中・研究対象を区別して載せる。 */
const areas = [
  {
    no: "01",
    name: "SMART CONTRACTS",
    status: ["実装済み", "テストネットで検証"],
    tech: "Ethereum / Solidity / ERC-20 / ERC-721",
    body: "トークン設計、スマートコントラクト、NFTの実装。",
  },
  {
    no: "02",
    name: "DECENTRALIZED APPLICATIONS",
    status: ["実装済み"],
    tech: "WalletConnect / RainbowKit / wagmi / viem",
    body: "ウォレット連携、署名、分散型アプリケーションの開発。",
  },
  {
    no: "03",
    name: "DIGITAL IDENTITY",
    status: ["実装済み", "テストネットで検証"],
    tech: "World ID / ENS / Passkey Wallet",
    body: "人間であることの証明、ID連携、本人確認を支える技術。",
  },
  {
    no: "04",
    name: "BLOCKCHAIN R&D",
    status: ["開発中", "研究対象"],
    tech: "IPFS / DID / VC / ZKP / DAO / DeFi / Layer 2 / Solana / x402 / USDC",
    body: "分散型ストレージへの保存（IPFS）は開発中です。Solanaは決済での利用経験があり、開発への活用は研究中です。分散型ID、ゼロ知識証明、DAO、x402やUSDCを使うAIエージェントの決済などは研究対象です。",
  },
];

export default function Web3Stack() {
  return (
    <section id="web3" aria-labelledby="web3-h" className="on-dark bg-[#050810] px-5 py-20 text-white md:px-8 md:py-28">
      <div className="mx-auto max-w-6xl">
        <p className="text-xs font-semibold tracking-[0.3em] text-[#8fb8ff]">THE TRUST INFRASTRUCTURE OF TOMORROW</p>
        <h2 id="web3-h" className="mt-4 text-2xl font-bold md:text-4xl">
          <span className="ph">Web3・</span>
          <span className="ph">ブロックチェーン</span>
          <span className="ph">実装</span>
        </h2>
        <p className="mt-6 max-w-3xl text-white/80 md:text-lg">
          改ざんできないデータ管理や、感謝・貢献を価値に変えるトークンエコノミー、プライバシーを守った本人確認など、「信頼を仕組みで担保する」ための分散型システムを設計・実装しています。
        </p>
        <div className="mt-10">
          <Web3Visual />
          <ol className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-xs text-white/75 md:text-sm" aria-label="映像で表しているブロックチェーンの仕組み">
            {["取引をブロックに入れる", "ネットワークで検証する", "前のブロックにつなぐ", "複数の拠点で共有する", "IDと所有権を証明する"].map((s, i) => (
              <li key={s}>
                <span className="mr-1.5 font-semibold text-[#8fb8ff]">{i + 1}</span>
                {s}
              </li>
            ))}
          </ol>
        </div>
        <ol className="mt-4 grid gap-px border border-white/15 bg-white/15 md:grid-cols-2">
          {areas.map((a) => (
            <li key={a.no} className="bg-[#0a1020] p-6 md:p-8">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-sm font-semibold text-[#8fb8ff]">{a.no}</p>
                <ul className="flex gap-2 text-xs" aria-label="状態">
                  {a.status.map((s) => (
                    <li key={s} className="border border-white/30 px-2 py-0.5 text-white/80">{s}</li>
                  ))}
                </ul>
              </div>
              <h3 className="mt-3 text-base font-bold tracking-[0.12em] md:text-lg">{a.name}</h3>
              <p className="mt-2 text-sm font-semibold text-white/90">{a.tech}</p>
              <p className="mt-2 text-sm text-white/70">{a.body}</p>
            </li>
          ))}
        </ol>
        <p className="mt-4 text-xs text-white/60">
          Ethereum / Solidity の検証は、テストネット（Sepolia Testnet）で行っています。本番のネットワークでの稼働ではありません。
        </p>
      </div>
    </section>
  );
}
