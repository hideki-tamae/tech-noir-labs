/* 下層ページの冒頭。濃色の背景に、見出しとリードを置く。 */
export default function PageHero({
  eyebrow,
  title,
  lead,
  children,
}: {
  eyebrow: string;
  title: React.ReactNode;
  lead: React.ReactNode;
  children?: React.ReactNode;
}) {
  return (
    <section className="on-dark bg-night px-5 py-16 text-white md:px-8 md:py-24">
      <div className="mx-auto max-w-6xl">
        <p className="text-xs font-semibold tracking-[0.3em] text-gold-bright">{eyebrow}</p>
        <h1 className="mt-4 max-w-4xl text-[clamp(1.6rem,6.4vw,2.25rem)] font-bold leading-[1.5] md:text-5xl md:leading-[1.4]">
          {title}
        </h1>
        <p className="mt-6 max-w-3xl text-white/85 md:text-lg">{lead}</p>
        {children && <div className="mt-8">{children}</div>}
      </div>
    </section>
  );
}
