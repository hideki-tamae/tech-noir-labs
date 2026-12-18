"use client";

export default function PrintButton({ className = "" }: { className?: string }) {
  return (
    <button type="button" onClick={() => window.print()} className={className}>
      印刷／PDF保存
      <span className="sr-only">（ブラウザの印刷画面を開きます）</span>
    </button>
  );
}
