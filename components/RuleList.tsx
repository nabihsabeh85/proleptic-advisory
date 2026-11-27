import Link from "next/link";

export type RuleItem = {
  title: string;
  body: string;
  link?: { label: string; href: string };
};

type RuleListProps = {
  items: readonly RuleItem[];
  numbered?: boolean;
  columns?: 1 | 2;
  tone?: "light" | "dark";
  as?: "ul" | "ol";
  className?: string;
};

const pad = (n: number) => String(n).padStart(2, "0");

/**
 * Editorial list: hairline rule above each row, optional two-digit index,
 * title set in the serif, body in the sans. No cards, no icons.
 */
export function RuleList({
  items,
  numbered = false,
  columns = 1,
  tone = "light",
  as,
  className = "",
}: RuleListProps) {
  if (items.length === 0) return null;
  const Tag = as ?? (numbered ? "ol" : "ul");
  const dark = tone === "dark";
  const rule = dark ? "border-slate" : "border-ink";
  const title = dark ? "text-paper" : "text-ink";
  const body = dark ? "text-mist" : "text-slate";
  const grid = columns === 2 ? "md:grid-cols-2 md:gap-x-12" : "";

  return (
    <Tag role="list" className={`grid ${grid} ${className}`}>
      {items.map((item, index) => (
        <li key={item.title} className={`border-t ${rule} py-7 md:py-8`}>
          <div className={numbered ? "grid grid-cols-[48px_1fr] gap-4 md:gap-8" : ""}>
            {numbered ? (
              <span
                className={`index-number pt-2 ${dark ? "text-mist" : ""}`}
                aria-hidden="true"
              >
                {pad(index + 1)}
              </span>
            ) : null}
            <div>
              <h3
                className={`font-serif text-[24px] leading-[1.2] font-medium md:text-[28px] ${title}`}
              >
                {numbered ? <span className="sr-only">{index + 1}. </span> : null}
                {item.title}
              </h3>
              <p className={`mt-3 max-w-[58ch] ${body}`}>{item.body}</p>
              {item.link ? (
                <Link
                  href={item.link.href}
                  className={`mt-5 inline-flex min-h-11 items-center font-semibold underline decoration-coral decoration-2 underline-offset-[4px] ${title}`}
                >
                  {item.link.label}
                  <span aria-hidden="true" className="ml-2">
                    →
                  </span>
                </Link>
              ) : null}
            </div>
          </div>
        </li>
      ))}
    </Tag>
  );
}
