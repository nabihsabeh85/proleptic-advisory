type DotListProps = {
  items: readonly string[];
  tone?: "light" | "dark";
  className?: string;
};

export function DotList({ items, tone = "light", className = "" }: DotListProps) {
  if (items.length === 0) return null;
  const color = tone === "dark" ? "text-paper" : "text-slate";
  return (
    <ul role="list" className={`space-y-4 ${color} ${className}`}>
      {items.map((item) => (
        <li key={item} className="flex items-start gap-4">
          <span
            className={`mt-[0.65em] inline-block size-1.5 flex-none rounded-full ${tone === "dark" ? "bg-paper" : "bg-ink"}`}
            aria-hidden="true"
          />
          <span className="measure">{item}</span>
        </li>
      ))}
    </ul>
  );
}
