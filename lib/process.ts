import type { IconName } from "@/components/site/Icon";
import { CONSULT_MINUTES } from "@/lib/site";

/* 支援の進め方（5段階）。トップとサービス詳細ページで同じものを使う。 */
export const STEPS: { icon: IconName; t: string; d: string }[] = [
  { icon: "chat", t: "相談", d: `${CONSULT_MINUTES}分の対話で、困りごとと目的を聞きます。` },
  { icon: "search", t: "課題整理", d: "任せる仕事・確かめる仕事・人が決める仕事に分けます。" },
  { icon: "pen", t: "設計・試作", d: "小さく動くものを作り、実際の業務で試せる形にします。" },
  { icon: "check", t: "実装・確認", d: "つくった結果を、人が確かめられる手順とあわせて仕上げます。" },
  { icon: "refresh", t: "運用・改善", d: "使い続けた結果を見て、直すところを直します。" },
];
