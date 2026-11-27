import type { Level } from "@/content/site";
import { site } from "@/content/site";

type LevelsDiagramProps = {
  highlight?: 1 | 2 | 3 | 4;
  className?: string;
};

/**
 * Four columns rising left to right. The rise is drawn with a bar whose
 * height grows per level, set above a ruled column of text. No cards.
 */
export function LevelsDiagram({ highlight, className = "" }: LevelsDiagramProps) {
  const { items, diagramLabel, levelWord, yourLevel } = site.home.levels;
  return (
    <ol
      role="list"
      aria-label={diagramLabel}
      className={`grid gap-x-6 gap-y-10 sm:grid-cols-2 md:grid-cols-4 md:items-end ${className}`}
    >
      {items.map((level: Level) => {
        const active = highlight === level.number;
        const barHeight = 24 + (level.number - 1) * 28;
        return (
          <li
            key={level.number}
            aria-current={active ? "step" : undefined}
            className="flex flex-col"
          >
            <span
              aria-hidden="true"
              className={`hidden w-full md:block ${active ? "bg-coral" : "bg-ink"}`}
              style={{ height: barHeight }}
            />
            <div
              className={`mt-0 border-t pt-5 md:mt-3 ${active ? "border-coral" : "border-ink"}`}
            >
              <p className="index-number uppercase">
                {levelWord} {level.number}
                {active ? <span className="text-coral"> · {yourLevel}</span> : null}
              </p>
              <p className="mt-3 font-serif text-[24px] leading-[1.2] font-medium text-ink md:text-[26px]">
                {level.name}
              </p>
              <p className="mt-3 text-[16px]">{level.line}</p>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
