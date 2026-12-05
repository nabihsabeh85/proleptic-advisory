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

/**
 * A list set like paragraphs in a letter: a hairline above each entry,
 * the title in the display serif, the body in the text serif.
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
  const rule = dark ? "border-slate" : "border-mist";
  const title = dark ? "text-paper" : "text-ink";
  const body = dark ? "text-mist" : "text-slate";
  const grid = columns === 2 ? "md:grid-cols-2 md:gap-x-16" : "";

  return (
    <Tag role="list" className={`grid ${grid} ${className}`}>
      {items.map((item) => (
        <li key={item.title} className={`border-t ${rule} py-7 md:py-8`}>
          <h3 className={`text-h3 ${title}`}>{item.title}</h3>
          <p className={`mt-3 max-w-[52ch] ${body}`}>{item.body}</p>
          {item.link ? (
            <Link
              href={item.link.href}
              className={`index-number mt-5 inline-flex min-h-11 items-center no-underline ${title} border-b border-coral pb-px`}
            >
              {item.link.label}
            </Link>
          ) : null}
        </li>
      ))}
    </Tag>
  );
}
