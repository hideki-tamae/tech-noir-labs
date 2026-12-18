/* 外部ページへのリンク。新しいタブで開くことを、見た目と読み上げの両方で示す。 */
export default function ExtLink({
  href,
  children,
  className = "",
}: {
  href: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
      {children}
      <span aria-hidden="true"> ↗</span>
      <span className="sr-only">（新しいタブで開きます）</span>
    </a>
  );
}
