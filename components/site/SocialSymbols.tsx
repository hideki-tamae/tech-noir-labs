import Image from "next/image";

/* A.I.L.A. FIGHTERSに登場する、社会課題の象徴。名称と課題はゲームの設定にもとづく。 */
const symbols = [
  { img: "edu-wing", name: "Edu-Guardian", issue: "教育格差", tint: "#cfe8ff" },
  { img: "aqua_abyss", name: "Aqua-Abyss", issue: "水資源と海の汚染", tint: "#c9f2ee" },
  { img: "kaiju", name: "Climate-Kaiju", issue: "気候変動", tint: "#ffe0c2" },
  { img: "elf", name: "Equality-Elf", issue: "ジェンダー格差", tint: "#eadcff" },
  { img: "energy_eater", name: "Energy-Eater", issue: "エネルギー危機", tint: "#fff0b8" },
  { img: "pixie", name: "Poverty-Pixie", issue: "貧困", tint: "#ffe4ec" },
  { img: "extinction_ent", name: "Extinction-Ent", issue: "生物多様性の喪失", tint: "#dcf2c8" },
  { img: "dopamine_djinn", name: "Dopamine-Djinn", issue: "スマホ依存", tint: "#ffd9f4" },
  { img: "echo_eidolon", name: "Echo-Eidolon", issue: "社会の分断", tint: "#e4ecff" },
  { img: "colossus", name: "Care-Colossus", issue: "ケア労働の疲弊", tint: "#fbe8c8" },
  { img: "silenced_siren", name: "Silenced-Siren", issue: "言論弾圧・人権侵害", tint: "#d6e2f4" },
  { img: "burnout_banshee", name: "Burnout-Banshee", issue: "過労・燃え尽き", tint: "#ffdcc8" },
];

export default function SocialSymbols() {
  return (
    <ul className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6">
      {symbols.map((s) => (
        <li
          key={s.img}
          className="flex flex-col items-center px-2 py-5 text-center text-ink"
          style={{ background: `radial-gradient(circle at 50% 40%, #fff 0%, ${s.tint} 78%)` }}
        >
          <div className="relative aspect-square w-full">
            <Image
              src={`/images/symbols/${s.img}-v2.webp`}
              alt={`${s.issue}の象徴 ${s.name}`}
              fill
              sizes="(min-width: 1024px) 180px, 45vw"
              className="object-contain"
            />
          </div>
          <p className="mt-3 text-sm font-semibold">{s.issue}</p>
          <p className="mt-1 text-xs text-ink-mute">{s.name}</p>
        </li>
      ))}
    </ul>
  );
}
