/* 利用しているサービスを示すためのロゴ表記。提携や推奨を意味するものではない。 */
const BRANDS = {
  zenn: { name: "Zenn", src: "https://cdn.simpleicons.org/zenn/3EA8FF" },
  line: { name: "LINE", src: "https://cdn.simpleicons.org/line/06C755" },
  hubspot: { name: "HubSpot", src: "https://cdn.simpleicons.org/hubspot/FF7A59" },
  n8n: { name: "n8n", src: "https://cdn.simpleicons.org/n8n/EA4B71" },
} as const;

export function BrandMark({ brand, className = "" }: { brand: keyof typeof BRANDS; className?: string }) {
  const { name, src } = BRANDS[brand];
  return (
    <p className={`flex items-center gap-2 self-start text-lg font-bold ${className}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt="" width={32} height={32} className="size-8" />
      {name}
    </p>
  );
}
