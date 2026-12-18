"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/*
 * 日本語の文節折り返し（word-break: auto-phrase）が使えないブラウザ（Safari・Firefoxなど）で、
 * 語の途中で折り返されるのを防ぐ。単語の切れ目に <wbr> を入れ、句読点や閉じ括弧の前では切らない。
 * auto-phrase が使えるブラウザ（Chrome）では何もしない。ボタンなど、後で文字が書き換わる所は触らない。
 */
const JA = /[぀-ヿ㐀-鿿]/;
const NO_START = /^[、。，．・：；？！）〕］｝」』】〉》ゝゞー々ぁぃぅぇぉっゃゅょゎァィゥェォッャュョヮヵヶ)\]}!?.,:;%]/;
const NO_END = /[（〔［｛「『【〈《([{]$/;
const ATTACH = new Set([
  "は", "が", "を", "に", "へ", "と", "で", "の", "も", "や", "か", "ね", "よ", "ば", "て", "し", "れ",
  "から", "まで", "より", "など", "って", "ます", "ません", "ました", "です", "でした", "ない", "なく",
  "れる", "られ", "せる", "させ", "いる", "いた", "ある", "あり", "たい", "こと", "ため", "ほか", "さ", "い",
]);
/* ひらがなだけの短い語は、助詞や活用語尾なので、前の語につなげる */
const HIRA = /^[\u3041-\u3096]+$/;
const SKIP = "button, script, style, textarea, svg, [data-no-wbr]";

function supported() {
  return typeof CSS !== "undefined" && CSS.supports("word-break", "auto-phrase");
}

export function insertPhraseBreaks(root: ParentNode = document) {
  if (typeof Intl === "undefined" || typeof Intl.Segmenter !== "function") return;
  const seg = new Intl.Segmenter("ja", { granularity: "word" });
  const nodes: Text[] = [];
  root.querySelectorAll("main, footer").forEach((r) => {
    const w = document.createTreeWalker(r, NodeFilter.SHOW_TEXT);
    let n: Node | null;
    while ((n = w.nextNode())) {
      const t = n as Text;
      const p = t.parentElement;
      if (!p || p.closest(SKIP) || p.closest("[data-wbr]")?.hasAttribute("data-wbr-done")) continue;
      if (JA.test(t.data) && t.data.length > 1) nodes.push(t);
    }
  });
  for (const t of nodes) {
    const parts = Array.from(seg.segment(t.data), (s) => s.segment);
    if (parts.length < 2) continue;
    const frag = document.createDocumentFragment();
    let buf = parts[0];
    for (let i = 1; i < parts.length; i++) {
      const cur = parts[i];
      const brk = !NO_START.test(cur) && !NO_END.test(buf) && !ATTACH.has(cur) && !(HIRA.test(cur) && cur.length <= 3) && !/\s$/.test(buf) && !/^\s/.test(cur);
      if (brk) {
        frag.append(document.createTextNode(buf), document.createElement("wbr"));
        buf = cur;
      } else buf += cur;
    }
    frag.append(document.createTextNode(buf));
    t.replaceWith(frag);
  }
}

export default function PhraseBreaks() {
  const pathname = usePathname();
  useEffect(() => {
    (window as unknown as { __phraseBreaks: typeof insertPhraseBreaks }).__phraseBreaks = insertPhraseBreaks;
    if (supported()) return;
    // 画像などの読み込み後に配置が変わるため、描画の後で一度だけ実行する
    const id = requestAnimationFrame(() => insertPhraseBreaks());
    return () => cancelAnimationFrame(id);
  }, [pathname]);
  return null;
}
