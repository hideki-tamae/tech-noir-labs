/* 見出しを補う線画アイコン。装飾なので、読み上げからは外す。 */
const paths = {
  chat: "M4 5h16v11H9l-5 4zM8 9h8M8 12h5",
  book: "M12 6C10 4 7 4 4 5v13c3-1 6-1 8 1 2-2 5-2 8-1V5c-3-1-6-1-8 1zM12 6v13",
  chart: "M4 4v16h16M8 16v-5M12 16V8M16 16v-8",
  search: "M11 4a7 7 0 100 14 7 7 0 000-14zM16 16l4 4",
  shield: "M12 3l8 3v6c0 5-4 8-8 9-4-1-8-4-8-9V6zM8.500 12l2.500 2.500 4.500-5",
  check: "M5 4h14v16H5zM8 12l3 3 5-6",
  lock: "M6 11h12v9H6zM9 11V8a3 3 0 016 0v3M12 14v3",
  code: "M9 7l-5 5 5 5M15 7l5 5-5 5",
  play: "M4 5h16v14H4zM10 9l5 3-5 3z",
  card: "M3 6h18v12H3zM7 10h4M7 14h7M16 10h2",
  calendar: "M4 6h16v14H4zM4 10h16M8 3v5M16 3v5",
  globe: "M12 3a9 9 0 100 18 9 9 0 000-18zM3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18",
  pen: "M4 20l1-5L16 4l4 4L9 19zM14 6l4 4",
  mic: "M9 5a3 3 0 016 0v6a3 3 0 01-6 0zM6 11a6 6 0 0012 0M12 17v4M9 21h6",
  music: "M9 18V6l10-2v12M9 18a3 3 0 11-6 0 3 3 0 016 0zM19 16a3 3 0 11-6 0 3 3 0 016 0z",
  award: "M12 3a6 6 0 100 12 6 6 0 000-12zM9 14l-2 7 5-3 5 3-2-7",
  news: "M4 5h13v14H6a2 2 0 01-2-2zM17 9h3v8a2 2 0 01-2 2M7 9h7M7 12h7M7 15h4",
  team: "M9 11a3 3 0 100-6 3 3 0 000 6zM3 20c0-4 3-6 6-6s6 2 6 6M17 11a2.500 2.500 0 100-5M17 14c3 0 4 3 4 6",
  refresh: "M20 7v5h-5M4 17v-5h5M19 12a7 7 0 00-12-5M5 12a7 7 0 0012 5",
} as const;

export type IconName = keyof typeof paths;

export default function Icon({ name, className = "h-7 w-7" }: { name: IconName; className?: string }) {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d={paths[name]} />
    </svg>
  );
}
