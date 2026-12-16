import type { ReactNode } from "react";

type Props = {
  id?: string;
  eyebrow: string;
  title: ReactNode;
  lead?: ReactNode;
  tone?: "cream" | "paper" | "night";
  children: ReactNode;
};

const toneClass = {
  cream: "bg-cream text-ink",
  paper: "bg-paper text-ink",
  night: "on-dark bg-night text-white",
};

export default function Section({
  id,
  eyebrow,
  title,
  lead,
  tone = "cream",
  children,
}: Props) {
  const dark = tone === "night";
  return (
    <section id={id} className={`${toneClass[tone]} px-5 py-20 md:px-8 md:py-28`}>
      <div className="mx-auto max-w-6xl">
        <p
          className={`text-xs font-semibold tracking-[0.3em] ${dark ? "text-gold-bright" : "text-gold"}`}
        >
          {eyebrow}
        </p>
        <h2 className="mt-4 max-w-3xl text-2xl font-bold md:text-4xl">{title}</h2>
        {lead && (
          <p className={`mt-6 max-w-3xl text-base md:text-lg ${dark ? "text-white/80" : "text-ink-soft"}`}>
            {lead}
          </p>
        )}
        <div className="mt-12 md:mt-14">{children}</div>
      </div>
    </section>
  );
}
