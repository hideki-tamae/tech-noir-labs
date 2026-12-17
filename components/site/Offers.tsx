import Section from "./Section";
import { BookingCta } from "./Cta";
import {
  AMAZON_AUTHOR_URL,
  CONSULT_MINUTES,
  GAME_DEMO_URL,
  OMORI_URL,
  PLANETARIUM_URL,
  TOUKA_URL,
} from "@/lib/site";

/* ご依頼の形と、自社の作品・商品への入口。確かめていない料金は書かない。 */
const forms = [
  {
    kind: "単発のご依頼",
    title: "設計・実装",
    items: ["AI導入と業務の整理", "AIエージェントの設計と実装", "Webサイト・Webサービスの開発"],
    get: "動く成果物と、人が確かめる手順。",
    price: "内容と範囲を確認して、お見積りします。",
  },
  {
    kind: "継続のご依頼",
    title: "保守・運用の支援",
    items: ["公開後の保守と改善", "AIエージェントの運用と見直し", "権限と成果の定期点検"],
    get: "止まらずに使い続けられる状態と、改善の記録。",
    price: "月ごとの内容を決めて、お見積りします。",
  },
];

const products = [
  ["AI委任診断（無料）", "AIに任せられそうな仕事を確かめる", "https://tnl-ai-delegation.vercel.app"],
  ["書籍", "AIエージェントの設計などの著書", AMAZON_AUTHOR_URL],
  ["LINE登録の特典", "AIエージェントの特典を受け取る", "https://tnl-line-lp.vercel.app"],
  ["A.I.L.A. FIGHTERS", "ゲームのデモ（英語版・PC向け）", GAME_DEMO_URL],
  ["心の重り偏差値マップ", "セルフチェックのWebアプリ（診断ではありません）", OMORI_URL],
  ["冬空の灯", "音楽アルバム", TOUKA_URL],
  ["PLANETARIUM", "音楽アルバム", PLANETARIUM_URL],
];

export default function Offers() {
  return (
    <Section
      id="offers"
      tone="paper"
      eyebrow="SERVICES & PRODUCTS"
      title={
        <>
          <span className="ph">ご依頼の形と、</span>
          <span className="ph">自社の商品・作品。</span>
        </>
      }
      lead={`はじめの${CONSULT_MINUTES}分の相談は無料です。相談のあとには、AIに任せられる仕事と人が確かめる仕事の切り分け、最初に試す業務の候補が分かります。`}
    >
      <ul className="grid gap-6 md:grid-cols-2">
        {forms.map((f) => (
          <li key={f.title} className="flex flex-col border border-ink bg-cream p-7">
            <p className="text-xs font-semibold tracking-[0.2em] text-gold">{f.kind}</p>
            <h3 className="mt-2 text-xl font-bold">{f.title}</h3>
            <ul className="mt-4 flex-1 space-y-2 text-ink-soft">
              {f.items.map((i) => (
                <li key={i} className="hang">・{i}</li>
              ))}
            </ul>
            <dl className="mt-5 space-y-3 border-t border-line pt-4 text-sm">
              <div>
                <dt className="font-semibold text-gold">お渡しするもの</dt>
                <dd>{f.get}</dd>
              </div>
              <div>
                <dt className="font-semibold text-gold">料金</dt>
                <dd>{f.price}</dd>
              </div>
            </dl>
          </li>
        ))}
      </ul>
      <div className="mt-6">
        <BookingCta>{CONSULT_MINUTES}分で導入余地を相談する（無料）</BookingCta>
      </div>
      <h3 className="mt-14 text-xl font-bold">すぐに使える・手に取れるもの</h3>
      <ul className="mt-4 grid gap-x-8 border-t border-line md:grid-cols-2">
        {products.map(([name, desc, href]) => (
          <li key={name} className="border-b border-line">
            <a href={href} target="_blank" rel="noopener noreferrer" className="flex min-h-16 items-center justify-between gap-4 py-3 hover:text-gold">
              <span>
                <span className="block font-bold">{name}</span>
                <span className="block text-sm text-ink-soft">{desc}</span>
              </span>
              <span aria-hidden="true" className="text-gold">↗</span>
              <span className="sr-only">（新しいタブ）</span>
            </a>
          </li>
        ))}
      </ul>
    </Section>
  );
}
