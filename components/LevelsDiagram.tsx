import type { Level } from "@/content/site";
import { site } from "@/content/site";

type LevelsDiagramProps = {
  highlight?: 1 | 2 | 3 | 4;
  className?: string;
};

const STEP_HEIGHTS = ["min-h-[200px]", "min-h-[240px]", "min-h-[280px]", "min-h-[320px]"];

function StairIcon({ filled, onInk }: { filled: number; onInk: boolean }) {
  const solid = onInk ? "var(--color-paper)" : "var(--color-ink)";
  const faint = onInk ? "var(--color-slate)" : "var(--color-mist)";
  return (
    <svg width="40" height="32" viewBox="0 0 40 32" aria-hidden="true" focusable="false">
      {[0, 1, 2, 3].map((i) => (
        <rect
          key={i}
          x={i * 10 + 1}
          y={32 - (i + 1) * 8}
          width="8"
          height={(i + 1) * 8}
          rx="1"
          fill={i < filled ? solid : faint}
        />
      ))}
    </svg>
  );
}

export function LevelsDiagram({ highlight, className = "" }: LevelsDiagramProps) {
  const { items, diagramLabel, levelWord, yourLevel } = site.home.levels;
  return (
    <ol
      role="list"
      aria-label={diagramLabel}
      className={`grid gap-4 md:grid-cols-4 md:items-end ${className}`}
    >
      {items.map((level: Level) => {
        const active = highlight === level.number;
        return (
          <li
            key={level.number}
            aria-current={active ? "step" : undefined}
            className={`flex flex-col rounded-card border p-6 ${
              STEP_HEIGHTS[level.number - 1]
            } max-md:min-h-0 ${
              active ? "border-ink bg-ink text-paper" : "border-mist bg-white text-slate"
            }`}
          >
            <StairIcon filled={level.number} onInk={active} />
            <p
              className={`mt-6 text-[13px] font-semibold tracking-[0.18em] uppercase ${
                active ? "text-paper" : "text-slate"
              }`}
            >
              {levelWord} {level.number}
              {active ? (
                <span>
                  {" "}
                  <span aria-hidden="true">/</span> {yourLevel}
                </span>
              ) : null}
            </p>
            <h3
              className={`mt-2 font-serif text-[22px] leading-[1.25] font-medium md:text-[26px] ${
                active ? "text-paper" : "text-ink"
              }`}
            >
              {level.name}
            </h3>
            <p className="text-small mt-3 md:mt-auto md:pt-6">{level.line}</p>
          </li>
        );
      })}
    </ol>
  );
}
