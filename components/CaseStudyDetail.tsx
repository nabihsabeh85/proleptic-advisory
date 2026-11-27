import { DotList } from "@/components/DotList";
import { site, type CaseStudy } from "@/content/site";

const pad = (n: number) => String(n).padStart(2, "0");

/**
 * One case study, set like a report spread: a sticky left column carries the
 * number, the headline figure and the facts; the right column runs the
 * narrative in three ruled blocks.
 */
export function CaseStudyDetail({ study, index }: { study: CaseStudy; index: number }) {
  const copy = site.caseStudyUi;
  const titleId = `${study.slug}-title`;
  return (
    <article
      id={study.slug}
      aria-labelledby={titleId}
      className="rule grid scroll-mt-28 gap-10 pt-8 md:grid-cols-[minmax(0,320px)_minmax(0,1fr)] md:gap-20 md:pt-10"
    >
      <header className="md:sticky md:top-28 md:self-start">
        <p className="index-number uppercase">
          {pad(index + 1)} · {study.function}
        </p>
        <p className="numeral mt-6 text-[72px] md:text-[96px]">{study.metric}</p>
        <p className="mt-3 max-w-[26ch] text-ink">{study.metricLabel}</p>
        <dl className="text-small mt-8 grid grid-cols-[auto_1fr] gap-x-4 gap-y-2">
          <dt className="font-semibold text-ink">{copy.platformLabel}</dt>
          <dd>{study.platform}</dd>
          <dt className="font-semibold text-ink">{copy.statusLabel}</dt>
          <dd>{study.status}</dd>
        </dl>
      </header>

      <div>
        <h2 id={titleId} className="text-h2 max-w-[22ch]">
          {study.title}
        </h2>
        <p className="text-body-lg mt-5 max-w-[56ch]">{study.summary}</p>

        <div className="mt-12 space-y-10">
          <section className="rule-soft grid gap-4 pt-6 md:grid-cols-[200px_1fr] md:gap-10">
            <h3 className="running-head">{copy.problem}</h3>
            <DotList items={study.problem} />
          </section>
          <section className="rule-soft grid gap-4 pt-6 md:grid-cols-[200px_1fr] md:gap-10">
            <h3 className="running-head">{copy.built}</h3>
            <DotList items={study.built} />
          </section>
          <section className="rule-soft grid gap-4 pt-6 md:grid-cols-[200px_1fr] md:gap-10">
            <h3 className="running-head">{copy.approach}</h3>
            <DotList items={study.approach} />
          </section>
          <section className="rule-soft grid gap-4 pt-6 md:grid-cols-[200px_1fr] md:gap-10">
            <h3 className="running-head">{copy.outcome}</h3>
            <p className="max-w-[56ch] text-ink">{study.outcome}</p>
          </section>
        </div>
      </div>
    </article>
  );
}
