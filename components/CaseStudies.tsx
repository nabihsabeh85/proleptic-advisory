import { site, type CaseStudy } from "@/content/site";
import { Eyebrow } from "@/components/Eyebrow";
import { Section } from "@/components/Section";

export function CaseStudies({ items }: { items: readonly CaseStudy[] }) {
  const visible = items.filter((item) => item.permissionConfirmed);
  if (visible.length === 0) return null;
  const copy = site.home.caseStudies;
  return (
    <Section labelledBy="case-studies-title">
      <Eyebrow>{copy.eyebrow}</Eyebrow>
      <h2 id="case-studies-title" className="text-h2 mt-4">
        {copy.title}
      </h2>
      <ul role="list" className="mt-12 grid gap-6 md:grid-cols-2">
        {visible.map((study) => (
          <li
            key={`${study.companyType}-${study.problem}`}
            className="rounded-card border border-mist bg-white p-8"
          >
            <p className="text-small">
              {study.companyType}, {study.size}
            </p>
            <dl className="mt-4 space-y-3">
              <div>
                <dt className="font-semibold text-ink">{copy.problem}</dt>
                <dd>{study.problem}</dd>
              </div>
              <div>
                <dt className="font-semibold text-ink">{copy.built}</dt>
                <dd>{study.built}</dd>
              </div>
              <div>
                <dt className="font-semibold text-ink">{copy.result}</dt>
                <dd>{study.result}</dd>
              </div>
            </dl>
            <blockquote className="mt-6 border-t border-mist pt-6">
              <p className="font-serif text-[22px] text-ink">{study.quote}</p>
              <footer className="text-small mt-2">{study.quoteRole}</footer>
            </blockquote>
          </li>
        ))}
      </ul>
    </Section>
  );
}
