import type { Stat } from "@/content/site";

type LedgerProps = {
  items: readonly Stat[];
  caption?: string;
  tone?: "light" | "dark";
  className?: string;
};

/**
 * Figures set like a ledger: value in the serif on the left, the fact on the
 * right, a hairline between rows. Reads as evidence, not as a stats banner.
 */
export function Ledger({ items, caption, tone = "light", className = "" }: LedgerProps) {
  if (items.length === 0) return null;
  const dark = tone === "dark";
  const rule = dark ? "border-slate" : "border-ink";
  const value = dark ? "text-paper" : "";
  const text = dark ? "text-mist" : "text-slate";
  return (
    <figure className={className}>
      <dl>
        {items.map((stat) => (
          <div
            key={stat.value}
            className={`grid grid-cols-[minmax(112px,auto)_1fr] items-baseline gap-x-6 border-t ${rule} py-5 md:grid-cols-[160px_1fr]`}
          >
            <dt className="sr-only">{stat.label}</dt>
            <dd
              className={`numeral text-[36px] md:text-[44px] ${value}`}
              aria-hidden="true"
            >
              {stat.value}
            </dd>
            <dd className={`text-[16px] leading-[1.5] md:text-[17px] ${text}`}>
              {stat.label}
            </dd>
          </div>
        ))}
      </dl>
      {caption ? (
        <figcaption className={`text-small mt-5 max-w-[60ch] ${text}`}>
          {caption}
        </figcaption>
      ) : null}
    </figure>
  );
}
