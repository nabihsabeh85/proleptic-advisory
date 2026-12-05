import Link from "next/link";
import { Logo } from "@/components/Logo";
import { site } from "@/content/site";

/**
 * The enclosed document: a statement of hours returned, typeset like the
 * monthly report the firm promises its clients. Every figure comes from the
 * case studies in content/site.ts.
 */
export function HoursStatement({ className = "" }: { className?: string }) {
  const copy = site.home.statement;
  const rows = site.home.explorer.items
    .map((item) => {
      const study = site.caseStudies.find((s) => s.slug === item.slug);
      return study ? { item, study } : null;
    })
    .filter((row): row is NonNullable<typeof row> => row !== null);

  return (
    <article
      className={`sheet settle px-6 py-8 md:px-14 md:py-12 ${className}`}
      aria-labelledby="statement-title"
    >
      <header className="flex flex-wrap items-end justify-between gap-6 border-b border-ink pb-6">
        <Logo variant="light" size="sm" />
        <p className="index-number text-right">{copy.prepared}</p>
      </header>

      <h2 id="statement-title" className="text-h2 mt-10">
        {copy.title}
      </h2>
      <p className="mt-3 max-w-[52ch] text-slate">{copy.intro}</p>

      <table className="mt-10 w-full border-collapse">
        <caption className="sr-only">{copy.title}</caption>
        <thead>
          <tr className="index-number border-b border-ink text-left">
            <th scope="col" className="pb-3 font-medium">
              {copy.columns.task}
            </th>
            <th scope="col" className="hidden pb-3 font-medium md:table-cell">
              {copy.columns.before}
            </th>
            <th scope="col" className="pb-3 text-right font-medium">
              {copy.columns.after}
            </th>
          </tr>
        </thead>
        <tbody>
          {rows.map(({ item, study }, index) => (
            <tr key={item.slug} className="border-b border-mist align-top">
              <td className="py-5 pr-6">
                <p className="text-ink">
                  <span className="index-number mr-3 tabular-nums" aria-hidden="true">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <Link
                    href={`/case-studies#${study.slug}`}
                    className="text-ink no-underline hover:underline hover:decoration-coral hover:underline-offset-[5px]"
                  >
                    {study.title}
                  </Link>
                </p>
                <p className="text-small mt-1.5 md:hidden">{item.before}</p>
                <p className="text-small mt-1.5">
                  {study.function} · {study.platform} · {study.status}
                </p>
              </td>
              <td className="hidden py-5 pr-6 text-slate md:table-cell md:max-w-[26ch]">
                {item.before}
              </td>
              <td className="py-5 text-right whitespace-nowrap">
                <span className="numeral block text-[28px] md:text-[32px]">
                  {study.metric}
                </span>
                <span className="text-small mt-1 block max-w-[18ch] text-right whitespace-normal md:ml-auto">
                  {study.metricLabel}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <footer className="mt-8 flex flex-wrap items-baseline justify-between gap-x-10 gap-y-3">
        <p className="text-small max-w-[60ch]">{copy.note}</p>
        <Link
          href={copy.link.href}
          className="index-number border-b border-coral pb-px text-ink"
        >
          {copy.link.label}
        </Link>
      </footer>
    </article>
  );
}
