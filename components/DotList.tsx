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
          <span className="dot mt-[0.6em] size-2" aria-hidden="true" />
          <span className="measure">{item}</span>
        </li>
      ))}
    </ul>
  );
}
