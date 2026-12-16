import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { BookingCta } from "@/components/site/Cta";
import { CONSULT_MINUTES } from "@/lib/site";

export const metadata: Metadata = {
  title: "実績｜実装してきたものと、その区分",
  description:
    "Tech Noir Labsが実装・公開してきたものを、顧客の導入事例・自社プロダクト・試作品・構想モデルに分けて掲載します。",
  alternates: { canonical: "/proof" },
  openGraph: { url: "/proof", title: "実績｜Tech Noir Labs" },
};

type Item = {
  name: string;
  meta?: string;
  role?: string;
  body: string;
  link?: { href: string; label: string };
};

function Group({
  id,
  mark,
  label,
  note,
  items,
  empty,
}: {
  id: string;
  mark: string;
  label: string;
  note: string;
  items: Item[];
  empty?: string;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-h`} className="border-t border-line py-14 md:py-20">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <p className="inline-block border border-gold px-2 py-0.5 text-xs font-semibold text-gold">
          {mark}
        </p>
        <h2 id={`${id}-h`} className="mt-4 text-2xl font-bold md:text-3xl">
          {label}
        </h2>
        <p className="mt-3 max-w-3xl text-ink-soft">{note}</p>

        {items.length === 0 ? (
          <p className="mt-8 border border-dashed border-ink-mute bg-paper p-6 text-ink-soft">
            {empty}
          </p>
        ) : (
          <ul className="mt-8 grid gap-6 md:grid-cols-2">
            {items.map((it) => (
              <li key={it.name} className="flex flex-col border border-line bg-paper p-7">
                <h3 className="text-xl font-bold">{it.name}</h3>
                {it.meta && <p className="mt-1 text-sm text-ink-mute">{it.meta}</p>}
                <p className="mt-4 flex-1 text-ink-soft">{it.body}</p>
                {it.role && (
                  <p className="mt-4 border-t border-line pt-3 text-sm">
                    <span className="font-semibold text-gold">担当・位置づけ：</span>
                    {it.role}
                  </p>
                )}
                {it.link && (
                  <a
                    href={it.link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex min-h-11 items-center text-sm font-semibold text-gold underline underline-offset-4"
                  >
                    {it.link.label}
                    <span className="sr-only">（新しいタブ）</span>
                  </a>
                )}
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}

const own: Item[] = [
  {
    name: "LINE配信の自動化基盤",
    meta: "Cloudflare Workers + D1",
    body: "OSSをベースに拡張した配信基盤。本番で稼働しています。",
  },
  {
    name: "A.I.L.A. FIGHTERS",
    meta: "ブラウザで遊べる3D格闘ゲーム",
    body: "社会課題の象徴と戦い、倒すのではなく「浄化」する世界観のゲームです。",
  },
  {
    name: "PLANETARIUM",
    meta: "音楽アルバム（生成AIと協働）",
    body: "生成AIと協働してつくった音楽作品です。",
    link: { href: "https://hideki-tamae.technoir-labs.net/planetarium/", label: "作品ページを見る" },
  },
  {
    name: "n8nによる業務自動化ワークフロー",
    meta: "n8n",
    body: "定型の連絡・整理作業を自動化するワークフローを、自社の業務で設計・運用しています。",
  },
  {
    name: "HubSpot 名刺フォローアップ自動化",
    meta: "開発中・自社業務で試用",
    body: "名刺情報から企業調査・お礼メールの下書き作成・HubSpotへの書き戻しまでを行う仕組み。メールは送信せず、下書きを人が確認してから使う設計です。",
    role: "設計・実装",
  },
  {
    name: "心の重み偏差値マップ",
    meta: "見えない重荷を可視化する",
    body: "目に見えにくい「重さ」を、見渡せる形にする取り組みです。",
  },
  {
    name: "『AIエージェント設計論』",
    meta: "書籍（著者）",
    body: "AIエージェントの設計の考え方をまとめた書籍。Amazonで出版し、実践編はZennで公開しています。",
  },
];

const hack: Item[] = [
  {
    name: "ReleaseKey",
    meta: "ETHGlobal Tokyo 2026（チーム出場）・GitHub公開",
    body: "AIが準備し、公開は人が決める。AIと人の承認設計を形にした提出物です。",
    link: { href: "https://github.com/hideki-tamae/releasekey", label: "GitHubで見る" },
  },
  {
    name: "Engawa（縁側）",
    meta: "Next.js / Cloud Run・GitHub公開",
    body: "支援の「引き継ぎ」を扱うツール。ハッカソンに提出しました。",
    link: { href: "https://github.com/hideki-tamae/engawa", label: "GitHubで見る" },
  },
];

const models: { name: string; goal: string; body: string }[] = [
  {
    name: "B2B SaaS 企業",
    goal: "営業の取りこぼしを減らす",
    body: "問い合わせへの一次対応と情報整理をAIエージェントで支え、最終判断は営業担当が行う構成。",
  },
  {
    name: "E-Commerce 事業",
    goal: "手作業の発注・在庫管理を減らす",
    body: "n8nなどのワークフローで定型作業を自動化し、例外処理は人が確認する構成。",
  },
  {
    name: "Healthcare & Clinic",
    goal: "問診前の情報整理を支える",
    body: "個人情報の取り扱いを最小限にしたうえで、受付前の情報整理を支援する構成。",
  },
  {
    name: "ケア可視化（SOLUNA / HAIS）",
    goal: "見えにくいケアの価値を可視化する",
    body: "これまで数字に表れにくかったケアを、データとして扱う仕組みの研究・構想です。",
  },
];

/* 実際のお客様の声や実績ではなく、相談内容を想定した例。イニシャルや感想文は付けない。 */
const consultExamples = [
  {
    theme: "n8nでの業務自動化",
    ask: "問い合わせへの返信や転記を毎回手でやっていて、時間が足りない。",
    plan: "作業の流れを書き出し、自動にする部分と、人が確認してから進める部分を分けて組みます。",
  },
  {
    theme: "HubSpotの顧客対応",
    ask: "名刺交換のあと、お礼の連絡や記録が後回しになってしまう。",
    plan: "コンタクトの情報整理とお礼メールの下書きを自動化し、送信は人が内容を読んでから行う形にします。",
  },
  {
    theme: "書籍づくりの伴走",
    ask: "本にしたい経験はあるのに、構成が決まらず書き進められない。",
    plan: "話を聞きながら目次を組み立て、原稿づくりからKindle出版の手順まで一緒に進めます。",
  },
];

export default function ProofPage() {
  return (
    <>
      <section className="on-dark relative isolate overflow-hidden bg-night text-white">
        <Image src="/images/hero-still.jpg" alt="" fill sizes="100vw" className="-z-20 object-cover opacity-25" />
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-night/70" />
        <div className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-24">
          <p className="text-xs font-semibold tracking-[0.3em] text-gold-bright">WORK</p>
          <h1 className="mt-4 text-3xl font-bold md:text-5xl">
            <span className="ph">実装してきたものと、</span>
            <span className="ph">その区分。</span>
          </h1>
          <p className="mt-6 max-w-3xl text-white/85 md:text-lg">
            できたこと・できないことを正直に伝えるため、実績は4つに分けて載せています。構想モデルを、顧客の導入実績のようには見せません。
          </p>
          <ul className="mt-8 flex flex-wrap gap-3 text-sm">
            {[
              ["#customers", "顧客の導入事例"],
              ["#own", "自社プロダクト・公開プロジェクト"],
              ["#hackathon", "試作品・ハッカソン提出物"],
              ["#models", "仮説検証用の構想モデル"],
            ].map(([href, t]) => (
              <li key={href}>
                <a href={href} className="inline-flex min-h-11 items-center border border-white/40 px-4 hover:bg-white hover:text-night">
                  {t}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <div className="bg-cream">
        <Group
          id="customers"
          mark="区分 A"
          label="顧客の導入事例"
          note="お客様の業務に導入し、成果を確認できたもの。公開の許可を得たものだけを載せます。"
          items={[]}
          empty="現在、公開許可のある顧客の導入事例・お客様の声は掲載していません。ご本人の許可をいただいたものから、イニシャル表記で順に追加します。"
        />
        <Group
          id="own"
          mark="区分 B"
          label="自社プロダクト・公開プロジェクト"
          note="自分たちでつくり、公開または運用しているもの。"
          items={own}
        />
        <Group
          id="hackathon"
          mark="区分 C"
          label="試作品・ハッカソン提出物"
          note="限られた期間で試作し、提出・公開したもの。顧客への導入実績ではありません。"
          items={hack}
        />
        <section id="models" aria-labelledby="models-h" className="border-t border-line py-14 md:py-20">
          <div className="mx-auto max-w-6xl px-5 md:px-8">
            <p className="inline-block border border-gold px-2 py-0.5 text-xs font-semibold text-gold">
              区分 D
            </p>
            <h2 id="models-h" className="mt-4 text-2xl font-bold md:text-3xl">
              仮説検証用の構想モデル
            </h2>
            <p className="mt-3 max-w-3xl text-ink-soft">
              業界の課題にTech Noir Labsの考え方を当てはめた設計案です。
              <strong className="font-semibold text-ink">
                特定のクライアントの実績ではなく、成果を保証するものでもありません。
              </strong>
            </p>
            <ul className="mt-8 grid gap-6 md:grid-cols-2">
              {models.map((m) => (
                <li key={m.name} className="border border-dashed border-ink-mute bg-paper p-7">
                  <h3 className="text-xl font-bold">{m.name}</h3>
                  <p className="mt-2 text-sm font-semibold text-gold">狙い：{m.goal}</p>
                  <p className="mt-4 text-ink-soft">{m.body}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="examples" aria-labelledby="examples-h" className="border-t border-line py-14 md:py-20">
          <div className="mx-auto max-w-6xl px-5 md:px-8">
            <h2 id="examples-h" className="text-2xl font-bold md:text-3xl">
              よくあるご相談の例
            </h2>
            <p className="mt-3 max-w-3xl text-ink-soft">
              相談の場面を想定した例です。
              <strong className="font-semibold text-ink">
                実在のお客様の声や、導入実績ではありません。
              </strong>
            </p>
            <ul className="mt-8 grid gap-6 md:grid-cols-3">
              {consultExamples.map((e) => (
                <li key={e.theme} className="border border-dashed border-ink-mute bg-paper p-7">
                  <p className="inline-block border border-gold px-2 py-0.5 text-xs font-semibold text-gold">
                    相談の例
                  </p>
                  <h3 className="mt-4 text-lg font-bold">{e.theme}</h3>
                  <p className="mt-4 text-sm font-semibold text-gold">こんなご相談</p>
                  <p className="mt-1 text-ink-soft">{e.ask}</p>
                  <p className="mt-4 text-sm font-semibold text-gold">進め方の例</p>
                  <p className="mt-1 text-ink-soft">{e.plan}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="border-t border-line py-14 md:py-20" aria-labelledby="oss-h">
          <div className="mx-auto max-w-6xl px-5 md:px-8">
            <h2 id="oss-h" className="text-xl font-bold md:text-2xl">GitHubの公開開発</h2>
            <p className="mt-4 max-w-3xl text-ink-soft">
              2026年12月15日時点で、GitHubの公開リポジトリは32本、うちAI関連は6本です。
              <a
                href="https://github.com/hideki-tamae"
                target="_blank"
                rel="noopener noreferrer"
                className="ml-1 font-semibold text-gold underline underline-offset-4"
              >
                GitHubを見る<span className="sr-only">（新しいタブ）</span>
              </a>
            </p>
          </div>
        </section>

        <section className="on-dark bg-night px-5 py-16 text-white md:px-8 md:py-24">
          <div className="mx-auto max-w-4xl">
            <h2 className="text-2xl font-bold md:text-3xl">
              <span className="ph">あなたの仕事に、</span>
              <span className="ph">どこまで使えるか。</span>
            </h2>
            <p className="mt-5 text-white/85 md:text-lg">
              {CONSULT_MINUTES}分の対話で、任せられる仕事と人が確かめる仕事を一緒に切り分けます。
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-6">
              <BookingCta>{CONSULT_MINUTES}分で導入余地を相談する（無料）</BookingCta>
              <Link href="/" className="inline-flex min-h-11 items-center text-sm underline underline-offset-4 hover:text-gold-bright">
                トップに戻る
              </Link>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
