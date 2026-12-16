/* 初版の刊行国。小さく表示するための簡略化した国旗。 */
const star = (x: number, y: number, r: number) =>
  Array.from({ length: 10 }, (_, i) => {
    const a = (Math.PI / 5) * i - Math.PI / 2;
    const d = i % 2 ? r * 0.4 : r;
    return `${(x + d * Math.cos(a)).toFixed(2)},${(y + d * Math.sin(a)).toFixed(2)}`;
  }).join(" ");

const flags = [
  {
    name: "日本",
    art: (
      <>
        <rect width="30" height="20" fill="#fff" />
        <circle cx="15" cy="10" r="6" fill="#bc002d" />
      </>
    ),
  },
  {
    name: "米国",
    art: (
      <>
        <rect width="30" height="20" fill="#fff" />
        {[0, 2, 4, 6, 8, 10, 12].map((i) => (
          <rect key={i} y={(i * 20) / 13} width="30" height={20 / 13} fill="#b22234" />
        ))}
        <rect width="13" height={(7 * 20) / 13} fill="#3c3b6e" />
        {[2.6, 6.5, 10.4].flatMap((x) => [2.7, 5.4, 8.1].map((y) => <polygon key={`${x}-${y}`} points={star(x, y, 1)} fill="#fff" />))}
      </>
    ),
  },
  {
    name: "中国",
    art: (
      <>
        <rect width="30" height="20" fill="#de2910" />
        <polygon points={star(5, 5, 3)} fill="#ffde00" />
        {[[10, 2], [12, 4], [12, 7], [10, 9]].map(([x, y]) => (
          <polygon key={`${x}-${y}`} points={star(x, y, 1)} fill="#ffde00" />
        ))}
      </>
    ),
  },
  {
    name: "スペイン",
    art: (
      <>
        <rect width="30" height="20" fill="#aa151b" />
        <rect y="5" width="30" height="10" fill="#f1bf00" />
      </>
    ),
  },
];

export default function Flags() {
  return (
    <span className="flex gap-2">
      {flags.map((f) => (
        <svg key={f.name} viewBox="0 0 30 20" role="img" aria-label={`${f.name}の国旗`} className="h-5 w-[30px] border border-line">
          {f.art}
        </svg>
      ))}
    </span>
  );
}
