import Image from "next/image";
import Link from "next/link";
import { CONTACT_EMAIL, NAV } from "@/lib/site";

export default function SiteFooter() {
  return (
    <footer className="on-dark bg-night text-white/80">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 md:grid-cols-[1.2fr_1fr_1fr] md:px-8">
        <div>
          <div className="flex items-center gap-3 text-white">
            <Image src="/noirlogo.png" alt="" width={36} height={36} className="h-9 w-9" />
            <span className="tracking-[0.2em]">
              TECH NOIR <span className="text-gold-bright">LABS</span>
            </span>
          </div>
          <p className="mt-5 text-sm leading-7">
            AIエージェントを、現場で使える仕組みに。
          </p>
        </div>

        <nav aria-label="フッターメニュー">
          <p className="text-xs tracking-[0.2em] text-gold-bright">MENU</p>
          <ul className="mt-4 space-y-1 text-sm">
            {NAV.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="inline-flex min-h-10 items-center hover:text-gold-bright">
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/privacy" className="inline-flex min-h-10 items-center hover:text-gold-bright">
                プライバシー
              </Link>
            </li>
          </ul>
        </nav>

        <div>
          <p className="text-xs tracking-[0.2em] text-gold-bright">OPERATOR</p>
          <dl className="mt-4 space-y-3 text-sm leading-7">
            <div>
              <dt className="text-white/60">運営</dt>
              <dd>Tech Noir Labs（代表 田前 秀樹）</dd>
            </div>
            <div>
              <dt className="text-white/60">メール</dt>
              <dd>
                <a href={`mailto:${CONTACT_EMAIL}`} className="underline underline-offset-4 hover:text-gold-bright">
                  {CONTACT_EMAIL}
                </a>
              </dd>
            </div>
          </dl>
        </div>
      </div>
      <div className="border-t border-white/10 px-5 py-6 text-center text-xs text-white/60">
        <p>&copy; 2026 Hideki Tamae / Tech Noir Labs. All rights reserved.</p>
        <p className="mt-2">
          <span className="ph">※一部ビジュアルにはイメージ画像</span>
          <span className="ph">（AI生成を含む）を使用しています。</span>
        </p>
      </div>
    </footer>
  );
}
