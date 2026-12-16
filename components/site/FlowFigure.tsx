import Icon, { type IconName } from "@/components/site/Icon";

export type FlowStep = { icon: IconName; label: string };

/* 仕組みの流れを示す補足図。実際の画面ではないので、図として描く。 */
export default function FlowFigure({ steps, className = "" }: { steps: FlowStep[]; className?: string }) {
  return (
    <ol aria-label="仕組みの流れ" className={`grid grid-cols-4 gap-1 bg-night px-2 py-6 text-center text-white ${className}`}>
      {steps.map((s, i) => (
        <li key={s.label} className="relative flex flex-col items-center gap-2">
          {i > 0 && (
            <span aria-hidden="true" className="absolute -left-1.5 top-3 text-gold-bright">
              ›
            </span>
          )}
          <span className="flex size-12 items-center justify-center rounded-full border border-gold-bright/60 text-gold-bright">
            <Icon name={s.icon} className="size-6" />
          </span>
          <span className="whitespace-pre-line text-[0.6875rem] leading-relaxed min-[380px]:text-xs">{s.label}</span>
        </li>
      ))}
    </ol>
  );
}
