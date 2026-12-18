import type { Metadata } from "next";
import Link from "next/link";
import PrintButton from "@/components/site/PrintButton";
import { BookingCta } from "@/components/site/Cta";
import { CONSULT_MINUTES } from "@/lib/site";

export const metadata: Metadata = {
  title: "AI委任の業務整理シート｜印刷・PDF保存",
  description:
    "一つの業務を選び、AIに任せる範囲と人が確認する手順をチームで考えるための、印刷できるシート。入力内容は保存も送信もされません。",
  alternates: { canonical: "/resources/ai-delegation-worksheet" },
  openGraph: { url: "/resources/ai-delegation-worksheet", title: "AI委任の業務整理シート｜Tech Noir Labs" },
};

/* 入力欄。保存・送信はしない（フォームにせず、状態も持たない）。印刷で手書きできる高さを確保する。 */
const line = "mt-1 block w-full border border-ink/50 bg-white px-2 py-1.5 text-base text-ink print:border-black";
const area = `${line} min-h-[4.5rem] resize-none print:min-h-[12mm]`;
const label = "block text-sm font-semibold";

function Field({ id, name, hint }: { id: string; name: string; hint?: string }) {
  return (
    <div>
      <label htmlFor={id} className={label}>{name}</label>
      {hint && <p className="text-xs text-ink-mute print:text-black">{hint}</p>}
      <input id={id} type="text" autoComplete="off" className={line} />
    </div>
  );
}

function Area({ id, name, hint, rows = 3 }: { id: string; name: string; hint?: string; rows?: number }) {
  return (
    <div>
      <label htmlFor={id} className={label}>{name}</label>
      {hint && <p className="text-xs text-ink-mute print:text-black">{hint}</p>}
      <textarea id={id} rows={rows} autoComplete="off" className={area} />
    </div>
  );
}

function Check({ name, children }: { name?: string; children: React.ReactNode }) {
  return (
    <label className="flex items-start gap-2 text-sm">
      <input type="checkbox" name={name} className="mt-1 size-4 accent-black" />
      <span>{children}</span>
    </label>
  );
}

function Block({ no, title, children, split = false }: { no: string; title: string; children: React.ReactNode; split?: boolean }) {
  return (
    <section className={`${split ? "" : "ws-block "}mt-7 print:mt-4`}>
      <h2 className="border-b-2 border-ink pb-1 text-lg font-bold print:text-[11.5pt]">
        <span className="mr-2 text-gold print:text-black">{no}</span>
        {title}
      </h2>
      <div className="mt-3 space-y-3">{children}</div>
    </section>
  );
}

const classes = ["AIに任せる", "AIが下書きし、人が確認する", "人が判断・実行する"];

export default function WorksheetPage() {
  return (
    <div className="ws-page bg-cream px-5 py-12 md:px-8 md:py-16">
      <div className="mx-auto max-w-4xl">
        <div className="no-print">
          <p className="text-xs font-semibold tracking-[0.3em] text-gold">WORKSHEET</p>
          <h1 className="mt-3 text-[clamp(1.5rem,6vw,2.25rem)] font-bold leading-[1.5]">
            <span className="ph">AI委任の</span>
            <span className="ph">業務整理シート</span>
          </h1>
          <p className="mt-4 max-w-3xl text-ink-soft md:text-lg">
            一つの業務を選び、AIに任せる範囲と、人が確認する手順を、チームで話し合うためのシートです。診断が「6つの業務の仕分け」なのに対し、このシートは「一つの業務を、試す計画にする」ために使います。
          </p>
          <ul className="mt-5 max-w-3xl space-y-2 text-sm text-ink-soft">
            <li className="hang">・画面で入力しても、内容は保存も送信もされません。ページを閉じると消えます。残したいときは、印刷またはPDF保存をしてください。</li>
            <li className="hang">・印刷はA4縦が基本です。白黒でも読めます。手書き用の欄も、そのまま印刷されます。</li>
            <li className="hang">・個人情報や秘密情報は、書き込まないでください。必要なときは、匿名化した内容や、架空の例にしてください。</li>
          </ul>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
            <PrintButton className="inline-flex min-h-12 items-center justify-center bg-gold-bright px-6 py-3 font-semibold text-night hover:bg-night hover:text-white" />
            <Link href="/resources" className="inline-flex min-h-12 items-center font-semibold text-gold underline underline-offset-4">
              リソース一覧へ戻る
            </Link>
          </div>
        </div>

        <div className="ws-sheet mt-10 border border-line bg-paper p-5 md:p-10 print:mt-0">
          <header>
            <p className="text-xs font-semibold tracking-[0.25em] text-gold print:text-black">TECH NOIR LABS</p>
            <p className="mt-1 text-2xl font-bold print:text-[15pt]">AI委任の業務整理シート</p>
            <p className="mt-2 border border-ink/40 p-2 text-xs print:border-black">
              個人情報・秘密情報は書き込まないでください。必要なときは、匿名化した内容や架空の例を使います。医療・法律・財務などの高リスクな判断は、安易に自動化せず、人の判断を残してください。
            </p>
          </header>

          <Block no="1" title="業務の基本">
            <Field id="ws-name" name="業務名" />
            <div className="grid items-end gap-3 sm:grid-cols-3 print:grid-cols-3">
              <Field id="ws-owner" name="担当者" />
              <Field id="ws-freq" name="実施頻度" hint="例：毎週1回" />
              <Field id="ws-time" name="1回あたりの所要時間" />
            </div>
          </Block>

          <Block no="2" title="入力する情報">
            <Area id="ws-input" name="この業務で使う入力情報" rows={2} />
            <fieldset>
              <legend className={label}>その情報に、次は含まれますか</legend>
              <div className="mt-1 flex flex-wrap gap-x-6 gap-y-1">
                <Check name="pii">個人情報を含む</Check>
                <Check name="secret">機密情報を含む</Check>
                <Check name="none">どちらも含まない</Check>
              </div>
            </fieldset>
          </Block>

          <Block no="3" title="手順と、任せ方の3分類" split>
            <p className="text-xs text-ink-mute print:text-black">作業の手順を順に書き、手順ごとに、3つの分類から1つを選びます。</p>
            {[1, 2, 3, 4, 5, 6].map((n) => (
              <fieldset key={n} className="ws-block grid gap-2 border border-ink/40 p-2 print:grid-cols-[1.4fr_1fr] print:border-black md:grid-cols-[1.4fr_1fr]">
                <legend className="sr-only">手順{n}</legend>
                <div>
                  <label htmlFor={`ws-step-${n}`} className="text-sm font-semibold">手順{n}</label>
                  <input id={`ws-step-${n}`} type="text" autoComplete="off" className={line} />
                </div>
                <div className="space-y-1 pt-1">
                  {classes.map((c) => (
                    <label key={c} className="flex items-start gap-2 text-xs">
                      <input type="radio" name={`ws-class-${n}`} className="mt-0.5 size-3.5 accent-black" />
                      <span>{c}</span>
                    </label>
                  ))}
                </div>
              </fieldset>
            ))}
          </Block>

          <Block no="4" title="確認と、誤りへの備え">
            <Area id="ws-check" name="出力を、誰が、何と照合するか" rows={2} />
            <Area id="ws-detect" name="誤りを見つける方法" rows={2} />
            <Area id="ws-impact" name="誤りが起きたときの影響" rows={2} />
            <fieldset>
              <legend className={label}>やり直しはできますか</legend>
              <div className="mt-1 flex flex-wrap gap-x-6 gap-y-1">
                {["できる", "一部できる", "できない"].map((v) => (
                  <label key={v} className="flex items-center gap-2 text-sm">
                    <input type="radio" name="ws-redo" className="size-4 accent-black" />
                    {v}
                  </label>
                ))}
              </div>
            </fieldset>
            <Area id="ws-stop" name="停止・差し戻しの方法" rows={2} />
          </Block>

          <Block no="5" title="最初に試す範囲">
            <Area id="ws-scope" name="最初に試す範囲" rows={2} />
            <div className="grid gap-3 sm:grid-cols-2">
              <Field id="ws-trial" name="試す回数または期間" />
              <Field id="ws-review" name="見直す日" />
            </div>
            <Area id="ws-metric" name="記録する指標" hint="例：確認にかかった時間、直した回数" rows={2} />
          </Block>

          <Block no="6" title="人の承認">
            <Field id="ws-approver" name="最終承認者" />
            <fieldset>
              <legend className={label}>人の承認が必要な操作（当てはまるものに印を付けます）</legend>
              <div className="mt-1 grid gap-1 sm:grid-cols-2">
                <Check>外部への送信</Check>
                <Check>公開・投稿</Check>
                <Check>金銭に関わる操作</Check>
                <Check>権限の変更</Check>
                <Check>削除など、元に戻せない操作</Check>
                <Check>その他（右に記入）</Check>
              </div>
              <input id="ws-other" type="text" autoComplete="off" aria-label="その他の承認が必要な操作" className={line} />
            </fieldset>
          </Block>

          <p className="mt-8 border-t border-ink/40 pt-3 text-xs text-ink-mute print:border-black print:text-black">
            このシートは、考えを整理するための道具です。結果や成果を保証するものではありません。Tech Noir Labs（technoir-labs.net）
          </p>
        </div>

        <div className="no-print mt-10 border-t border-line pt-8">
          <h2 className="text-xl font-bold">記入したあとに</h2>
          <ul className="mt-3 space-y-2 text-ink-soft">
            <li className="hang">・最初に試す範囲が決まったら、{CONSULT_MINUTES}分の無料相談で一緒に確かめられます。相談のあとに、こちらから無理にお勧めすることはありません。</li>
            <li className="hang">・まだ業務を決めていない場合は、先に<Link href="/resources/ai-delegation" className="font-semibold text-gold underline underline-offset-4">AI委任診断</Link>を試せます。</li>
          </ul>
          <div className="mt-5 flex flex-wrap items-center gap-4">
            <BookingCta tone="ghost-light">{CONSULT_MINUTES}分で相談する（無料）</BookingCta>
            <Link href="/proof#own" className="inline-flex min-h-11 items-center font-semibold text-gold underline underline-offset-4">自社で運用している実例を見る</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
