import Image from "next/image";

/* TuneCore Japanの配信ページ（SOLUNA・SOUTHERN CROSS、2026年12月16日確認）に載っている配信先。 */
const stores = [
  { name: "Apple Music", icon: "apple-music" },
  { name: "Spotify", icon: "spotify" },
  { name: "YouTube Music", icon: "youtube-music" },
  { name: "LINE MUSIC", icon: "line-music" },
  { name: "Amazon Music", icon: "amazon-music" },
  { name: "AWA", icon: "awa" },
  { name: "iTunes", icon: "itunes" },
  { name: "レコチョク", icon: "recochoku" },
  { name: "mora", icon: "mora" },
  { name: "Deezer", icon: "deezer" },
  { name: "KKBOX", icon: "kkbox" },
  { name: "dヒッツ", icon: null },
  { name: "music.jp", icon: "musicjp" },
  { name: "dwango.jp", icon: null },
  { name: "animelo mix", icon: "animelo" },
  { name: "OTOTOY", icon: "ototoy" },
  { name: "mysound", icon: "mysound" },
  { name: "うたパス", icon: null },
  { name: "楽天ミュージック", icon: "rakuten-music" },
  { name: "USEN", icon: "usen" },
  { name: "OTORAKU", icon: "otoraku" },
  { name: "QQ Music", icon: "qq-music" },
  { name: "Kugou Music", icon: "kugou" },
  { name: "Kuwo Music", icon: "kuwo" },
  { name: "NetEase", icon: "netease" },
  { name: "JOOX", icon: "joox" },
  { name: "TIDAL", icon: "tidal" },
  { name: "FLO", icon: "flo" },
  { name: "VIBE", icon: "vibe" },
  { name: "Melon", icon: "melon" },
  { name: "Qobuz", icon: "qobuz" },
  { name: "genie", icon: "genie" },
  { name: "TikTok", icon: "tiktok" },
];

export default function MusicStores() {
  return (
    <ul className="mt-4 flex flex-wrap gap-2">
      {stores.map((s) => (
        <li key={s.name} className="flex items-center gap-2 border border-line bg-paper px-2.5 py-1.5 text-xs text-ink-soft">
          {s.icon && (
            <Image src={`/images/stores/${s.icon}.png`} alt="" width={20} height={20} className="h-5 w-5 rounded-sm" />
          )}
          {s.name}
        </li>
      ))}
    </ul>
  );
}
