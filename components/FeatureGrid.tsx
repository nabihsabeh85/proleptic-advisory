import {
  BarChart3,
  BookOpen,
  FileText,
  Inbox,
  ListChecks,
  Scale,
  type LucideIcon,
} from "lucide-react";

const ICONS: Record<string, LucideIcon> = {
  inbox: Inbox,
  "file-text": FileText,
  "book-open": BookOpen,
  "list-checks": ListChecks,
  scale: Scale,
  "bar-chart-3": BarChart3,
};

type Feature = { icon: string; title: string; body: string };

export function FeatureGrid({ items }: { items: readonly Feature[] }) {
  if (items.length === 0) return null;
  return (
    <ul role="list" className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {items.map((item) => {
        const Icon = ICONS[item.icon];
        return (
          <li key={item.title} className="rounded-card border border-mist bg-white p-6">
            {Icon ? (
              <Icon className="size-7 text-ink" strokeWidth={1.5} aria-hidden="true" />
            ) : null}
            <h3 className="text-h3 mt-5">{item.title}</h3>
            <p className="mt-2">{item.body}</p>
          </li>
        );
      })}
    </ul>
  );
}
