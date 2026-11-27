import Link from "next/link";
import { site, type CaseStudy } from "@/content/site";

type CaseIndexProps = {
  slugs?: readonly string[];
  tone?: "light" | "dark";
  className?: string;
};

/**
 * A table of contents for case studies: metric, function, title, link. Each
 * row is a hairline-ruled line, not a card.
 */
export function CaseIndex({ slugs, tone = "light", className = "" }: CaseIndexProps) {
  const studies: CaseStudy[] = slugs
    ? slugs
        .map((slug) => site.caseStudies.find((study) => study.slug === slug))
        .filter((study): study is CaseStudy => study !== undefined)
    : [...site.caseStudies];
  if (studies.length === 0) return null;

  const dark = tone === "dark";
  const rule = dark ? "border-slate" : "border-ink";
  const ink = dark ? "text-paper" : "text-ink";
  const muted = dark ? "text-mist" : "text-slate";
  const copy = site.caseStudyUi;

  return (
    <ol role="list" className={className}>
      {studies.map((study) => (
        <li key={study.slug} className={`border-t ${rule}`}>
          <Link
            href={`/case-studies#${study.slug}`}
            className="group grid gap-x-8 gap-y-3 py-6 md:grid-cols-[160px_1fr_auto] md:items-baseline md:py-7"
          >
            <span className="flex items-baseline gap-3 md:block">
              <span className={`numeral text-[32px] md:text-[36px] ${ink}`}>
                {study.metric}
              </span>
            </span>
            <span className="min-w-0">
              <span className={`index-number block uppercase ${dark ? "text-mist" : ""}`}>
                {study.function} · {study.platform}
              </span>
              <span
                className={`mt-2 block font-serif text-[22px] leading-[1.25] font-medium md:text-[26px] ${ink} group-hover:underline group-hover:decoration-coral group-hover:decoration-2 group-hover:underline-offset-[5px]`}
              >
                {study.title}
              </span>
              <span className={`mt-2 block max-w-[60ch] text-[16px] ${muted}`}>
                {study.metricLabel}
              </span>
            </span>
            <span className={`hidden font-semibold md:block ${ink}`} aria-hidden="true">
              {copy.readMore} →
            </span>
          </Link>
        </li>
      ))}
    </ol>
  );
}
