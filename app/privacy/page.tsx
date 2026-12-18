import type { Metadata } from "next";
import { CONTACT_EMAIL } from "@/lib/site";

export const metadata: Metadata = {
  title: "プライバシー",
  description: "Tech Noir Labs公式サイトでの情報の取り扱いについて。",
  alternates: { canonical: "/privacy" },
  robots: { index: true, follow: true },
};

export default function PrivacyPage() {
  return (
    <article className="bg-cream px-5 py-16 md:px-8 md:py-24">
      <div className="mx-auto max-w-3xl">
        <p className="text-xs font-semibold tracking-[0.3em] text-gold">PRIVACY</p>
        <h1 className="mt-4 text-3xl font-bold md:text-4xl">プライバシーについて</h1>
        <div className="mt-10 space-y-8 text-ink-soft md:text-lg">
          <section>
            <h2 className="text-xl font-bold text-ink">このサイトが集める情報</h2>
            <p className="mt-3">
              このサイトに、お名前やメールアドレスを入力するフォームはありません。面談のご予約は外部サービス「Calendly」のページで行い、入力いただいた情報はCalendlyに送られます。取り扱いはCalendlyのプライバシーポリシーに従います。
            </p>
          </section>
          <section>
            <h2 className="text-xl font-bold text-ink">アクセスの計測</h2>
            <p className="mt-3">
              ページの閲覧数などを知るために、Vercel Web Analyticsを使っています。Cookieは使わず、個人を特定しない形で集計します。
            </p>
          </section>
          <section>
            <h2 className="text-xl font-bold text-ink">Google アナリティクスの利用</h2>
            <p className="mt-3">
              どのページが読まれ、どのリンクが押されたかを知るために、Google LLCの「Google アナリティクス」を使っています。Cookieを使い、閲覧したページ、押したリンク、参照元、端末やブラウザの種類、おおよその地域などの情報がGoogleに送られます。お名前やメールアドレスは送りません。サイトの改善の目的にのみ使います。
            </p>
            <p className="mt-3">
              送信を止めたい場合は、ブラウザでCookieを無効にするか、
              <a href="https://tools.google.com/dlpage/gaoptout?hl=ja" target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">Googleのオプトアウト アドオン</a>
              をご利用ください。
            </p>
          </section>
          <section>
            <h2 className="text-xl font-bold text-ink">埋め込みの動画（YouTube）</h2>
            <p className="mt-3">
              会社紹介ページの「TEDの講演を再生する」「予告編を再生する」を押すと、YouTube（Google LLC）で再生します。TEDの講演は、押してすぐ再生できるように、会社紹介ページで講演の枠が近づいた時点でYouTubeの再生画面を読み込みます。TEDのロゴと予告編の表紙の画像も、YouTube（Google）の画像サーバーから読み込みます。
            </p>
            <p className="mt-3">
              再生には、YouTubeのプライバシー強化モードを使います。再生後の取り扱いは、Googleのプライバシーポリシーに従います。
            </p>
          </section>
          <section>
            <h2 className="text-xl font-bold text-ink">メールでのご連絡</h2>
            <p className="mt-3">
              <a href={`mailto:${CONTACT_EMAIL}`} className="underline underline-offset-4">{CONTACT_EMAIL}</a>
              {" "}にいただいたご連絡は、ご返信と、ご相談内容の確認の目的にのみ使います。
            </p>
          </section>
          <section>
            <h2 className="text-xl font-bold text-ink">ご相談時の機密情報</h2>
            <p className="mt-3">
              個人情報・機密情報は、ご相談時にお取り扱いの範囲を確認します。不要な情報は、お送りいただかなくて構いません。
            </p>
          </section>
          <section>
            <h2 className="text-xl font-bold text-ink">お問い合わせ</h2>
            <p className="mt-3">
              この内容についてのご質問は、{CONTACT_EMAIL} までご連絡ください。
            </p>
          </section>
        </div>
      </div>
    </article>
  );
}
