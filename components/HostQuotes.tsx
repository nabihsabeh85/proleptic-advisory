import { site, type HostQuote } from "@/content/site";
import { Section } from "@/components/Section";

export function HostQuotes({ items }: { items: readonly HostQuote[] }) {
  const visible = items.filter((item) => item.permissionConfirmed);
  if (visible.length === 0) return null;
  return (
    <Section labelledBy="host-quotes-title">
      <h2 id="host-quotes-title" className="text-h2">
        {site.speaking.hostQuotes.title}
      </h2>
      <ul role="list" className="mt-10 grid gap-6 md:grid-cols-2">
        {visible.map((item) => (
          <li key={item.quote} className="rounded-card border border-mist bg-white p-8">
            <blockquote>
              <p className="font-serif text-[22px] text-ink">{item.quote}</p>
              <footer className="text-small mt-3">
                {item.author}, {item.role}
              </footer>
            </blockquote>
          </li>
        ))}
      </ul>
    </Section>
  );
}
