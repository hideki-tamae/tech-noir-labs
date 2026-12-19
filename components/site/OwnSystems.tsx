import Image from "next/image";
import Icon from "./Icon";
import Section from "./Section";
import { PageCta } from "./Cta";

/* 自社で実際に使っている仕組み。結果だけを載せ、作り方は公開しない方針。 */
const roles = [
  { icon: "chat", role: "受付・ご案内", value: "登録してくれた方へ、次のご案内が順番に届きます。", status: "稼働中" },
  { icon: "book", role: "集客・出版", value: "一つのテーマを、書籍・記事・動画に広げて届けます。", status: "稼働中" },
  { icon: "chart", role: "数字の集計", value: "友だち数や訪問数を定期的に集め、次の打ち手の材料にします。", status: "稼働中" },
  { icon: "search", role: "調査・整理", value: "講演や競合の情報を集め、要点にまとめて判断の材料にします。", status: "稼働中" },
  { icon: "shield", role: "保守・安全", value: "毎朝、リンク切れや配信の遅れを点検し、異常を知らせます。", status: "稼働中" },
  { icon: "check", role: "公開前の点検", value: "誇大な表現や案内の抜けを、公開する前に洗い出します。", status: "稼働中" },
  { icon: "lock", role: "安全点検", value: "公開の前などに、秘密情報の漏れや設定の穴を調べます。", status: "稼働中" },
  { icon: "code", role: "開発", value: "思いついた構想を、触って確かめられる形にします。", status: "稼働中" },
  { icon: "play", role: "制作", value: "音楽・映像・ゲームを、企画から公開まで形にします。", status: "稼働中" },
  { icon: "card", role: "営業事務", value: "名刺交換のあとの下調べと、お礼メールの下書きを任せます。", status: "稼働中" },
  { icon: "card", role: "決済・精算", value: "決済状況や取引記録を確認し、承認された条件に基づいて支払い・精算業務を支援します。", status: "稼働中" },
] as const;

const trials = [
  {
    label: "無料の診断",
    title: "AI委任診断",
    img: "tool-delegation",
    body: "あなたの仕事のうち、どこをAIに任せられそうかを確かめられます。",
    href: "https://tnl-ai-delegation.vercel.app",
    cta: "診断してみる",
  },
  {
    label: "ゲームのデモ",
    title: "A.I.L.A. FIGHTERS",
    img: "aila-fighters",
    body: "社会課題の象徴と向き合う格闘ゲームを、ブラウザで体験できます（英語版・PC向け）。",
    href: "https://aila-fighters-en-k7q3.pages.dev/",
    cta: "遊んでみる",
  },
  {
    label: "LINE登録の特典",
    title: "AIエージェント無料プレゼント",
    img: "tool-line",
    body: "同じ説明をAIに何度も繰り返している方へ、特典をお渡ししています。",
    href: "https://tnl-line-lp.vercel.app",
    cta: "特典を見る",
  },
  {
    label: "セルフチェック",
    title: "心の重り偏差値マップ",
    img: "omori-app-v1",
    body: "抱えている重さを、地図のように眺めるためのWebアプリです。医療上の診断ではありません。",
    href: "https://omori-hensachi.vercel.app",
    cta: "試してみる",
  },
];

export default function OwnSystems() {
  return (
    <>
      <Section
        id="team"
        tone="night"
        eyebrow="OUR OWN OPERATIONS"
        title={
          <>
            <span className="ph">11人分の役割を、</span>
            <span className="ph">一人とAIで。</span>
          </>
        }
        lead="お客様に提案する前に、まず自社の仕事で使っています。任せるところはAIに任せ、送信や公開などの大事な判断は人が確かめます。"
      >
        {/* 人は一人、AIの役割は11。言葉と同じ数を図で示す。 */}
        <div className="mb-8 flex flex-col items-center gap-6 border border-white/15 bg-night-2 p-6 md:flex-row md:justify-center md:gap-10 md:p-8">
          <figure className="text-center">
            <Image
              src="/images/founder.jpg"
              alt="Tech Noir Labs 代表 田前秀樹"
              width={445}
              height={449}
              sizes="128px"
              className="mx-auto h-32 w-32 rounded-full border-2 border-gold-bright object-cover object-top"
            />
            <figcaption className="mt-3 text-sm font-semibold">
              <span className="ph">人は一人。</span>
              <span className="ph">決めて、確かめる。</span>
            </figcaption>
          </figure>
          <p aria-hidden="true" className="text-3xl font-bold text-gold-bright">＋</p>
          <figure className="text-center">
            <div className="mx-auto flex max-w-[22rem] flex-wrap justify-center gap-3" aria-hidden="true">
              {roles.map((r) => (
                <span
                  key={r.role}
                  className="flex h-12 w-12 items-center justify-center rounded-full border border-gold-bright/60 text-gold-bright md:h-14 md:w-14"
                >
                  <Icon name={r.icon} className="h-6 w-6" />
                </span>
              ))}
            </div>
            <figcaption className="mt-3 text-sm font-semibold">
              <span className="ph">AIの役割は11。</span>
              <span className="ph">手を動かし続ける。</span>
            </figcaption>
          </figure>
        </div>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5">
          {roles.map((r) => (
            <li key={r.role} className="border border-white/15 bg-night-2 p-6 last:col-span-full">
              <div className="flex items-center justify-between gap-3 text-gold-bright">
                <Icon name={r.icon} />
                <p className="text-xs font-semibold">{r.status}</p>
              </div>
              <h3 className="mt-3 text-lg font-bold">{r.role}</h3>
              <p className="mt-3 text-sm text-white/80">{r.value}</p>
            </li>
          ))}
        </ul>
        <p className="mt-6 text-sm text-white/70">11人分は、稼働中の役割の数です。作業時間を測った値ではありません。</p>
        <div className="mt-8">
          <p className="mb-4 text-lg font-bold">あなたの会社では、どの役割から任せますか？</p>
          <PageCta href="#contact">任せたい役割を相談する</PageCta>
        </div>
      </Section>

      <Section id="try" tone="paper" eyebrow="TRY IT" title="いま、触って確かめられます" lead="説明を読むより、まず一つ試してみてください。">
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {trials.map((t) => (
            <li key={t.title} className="relative flex flex-col border border-line bg-cream p-6 transition-colors hover:border-gold">
              <Image
                src={`/images/${t.img}.jpg`}
                alt={`${t.title}の画面`}
                width={640}
                height={400}
                sizes="(min-width: 1024px) 260px, (min-width: 640px) 50vw, 100vw"
                className="mb-4 aspect-[16/10] w-full border border-line bg-night object-cover"
              />
              <p className="text-xs font-semibold text-gold">{t.label}</p>
              <h3 className="mt-3 text-lg font-bold">{t.title}</h3>
              <p className="mt-3 flex-1 text-sm text-ink-soft">{t.body}</p>
              <a
                href={t.href}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex min-h-11 items-center justify-center bg-gold px-4 text-sm font-semibold text-white after:absolute after:inset-0"
              >
                {t.cta}
                <span className="sr-only">（{t.title}・新しいタブ）</span>
              </a>
            </li>
          ))}
        </ul>
      </Section>
    </>
  );
}
