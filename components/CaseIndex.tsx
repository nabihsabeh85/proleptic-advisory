import Link from "next/link";
import { site, type CaseStudy } from "@/content/site";

type CaseIndexProps = {
  slugs?: readonly string[];
  tone?: "light" | "dark";
  className?: string;
};

/**
 * A contents list of case studies: title, function and platform, the figure
 * set right like a page number.
 */
export function CaseIndex({ slugs, tone = "light", className = "" }: CaseIndexProps) {
  const studies: CaseStudy[] = slugs
    ? slugs
        .map((slug) => site.caseStudies.find((study) => study.slug === slug))
        .filter((study): study is CaseStudy => study !== undefined)
    : [...site.caseStudies];
  if (studies.length === 0) return null;

  const dark = tone === "dark";
  const rule = dark ? "border-slate" : "border-mist";
  const ink = dark ? "text-paper" : "text-ink";
  const muted = dark ? "text-mist" : "text-slate";

  return (
    <ol
      role="list"
      className={`border-t ${dark ? "border-slate" : "border-ink"} ${className}`}
    >
      {studies.map((study) => (
        <li key={study.slug} className={`border-b ${rule}`}>
          <Link
            href={`/case-studies#${study.slug}`}
            className="group grid gap-x-8 gap-y-2 py-6 no-underline md:grid-cols-[minmax(0,1fr)_auto] md:items-baseline"
          >
            <span className="min-w-0">
              <span
                className={`text-h3 block ${ink} group-hover:underline group-hover:decoration-coral group-hover:decoration-1 group-hover:underline-offset-[5px]`}
              >
                {study.title}
              </span>
              <span className={`text-small mt-1.5 block ${muted}`}>
                {study.function} · {study.platform}
              </span>
            </span>
            <span className="md:text-right">
              <span className={`numeral block text-[28px] md:text-[32px] ${ink}`}>
                {study.metric}
              </span>
              <span className={`text-small mt-1 block max-w-[22ch] ${muted} md:ml-auto`}>
                {study.metricLabel}
              </span>
            </span>
          </Link>
        </li>
      ))}
    </ol>
  );
}
