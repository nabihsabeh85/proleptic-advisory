import type { Stat } from "@/content/site";

type LedgerProps = {
  items: readonly Stat[];
  caption?: string;
  tone?: "light" | "dark";
  className?: string;
};

/**
 * The margin index: a narrow column of figures under one hairline, set the
 * way a letter's marginalia would be.
 */
export function Ledger({ items, caption, tone = "light", className = "" }: LedgerProps) {
  if (items.length === 0) return null;
  const dark = tone === "dark";
  const rule = dark ? "border-slate" : "border-ink";
  const soft = dark ? "border-slate" : "border-mist";
  const value = dark ? "text-paper" : "";
  const text = dark ? "text-mist" : "text-slate";
  return (
    <figure className={className}>
      <dl className={`border-t ${rule}`}>
        {items.map((stat) => (
          <div key={stat.value} className={`border-b ${soft} py-4`}>
            <dt className="sr-only">{stat.label}</dt>
            <dd className={`numeral text-[30px] ${value}`} aria-hidden="true">
              {stat.value}
            </dd>
            <dd className={`text-small mt-1.5 ${text}`}>{stat.label}</dd>
          </div>
        ))}
      </dl>
      {caption ? (
        <figcaption className={`text-small mt-4 ${text}`}>{caption}</figcaption>
      ) : null}
    </figure>
  );
}
