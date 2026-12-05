import type { Metadata } from "next";
import { Button } from "@/components/Button";
import { CaseExplorer } from "@/components/CaseExplorer";
import { CaseStudyDetail } from "@/components/CaseStudyDetail";
import { RuleList } from "@/components/RuleList";
import { Section } from "@/components/Section";
import { SplitSection } from "@/components/SplitSection";
import { site } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: site.caseStudiesPage.metadata.title,
  description: site.caseStudiesPage.metadata.description,
  path: "/case-studies",
});

export default function CaseStudiesPage() {
  const { hero, disclosure, principles, cta } = site.caseStudiesPage;

  return (
    <>
      <Section
        reveal={false}
        labelledBy="cases-title"
        className="pt-14 pb-16 md:pt-24 md:pb-20"
      >
        <h1 id="cases-title" className="text-display max-w-[16ch]">
          {hero.title}
        </h1>
        <div className="mt-10 grid gap-10 md:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] md:gap-20">
          <p className="text-body-lg max-w-[52ch]">{hero.body}</p>
          <p className="text-small max-w-[44ch] md:justify-self-end">{disclosure}</p>
        </div>
      </Section>

      <Section labelledBy="explorer-title" divider>
        <CaseExplorer />
      </Section>

      <Section labelledBy="cases-list-title" tone="white">
        <h2 id="cases-list-title" className="sr-only">
          {hero.title}
        </h2>
        <div className="space-y-20 md:space-y-28">
          {site.caseStudies.map((study, index) => (
            <CaseStudyDetail key={study.slug} study={study} index={index} />
          ))}
        </div>
      </Section>

      <SplitSection id="principles" title={principles.title}>
        <RuleList items={principles.items} numbered />
      </SplitSection>

      <Section labelledBy="cases-cta-title" divider>
        <div className="grid gap-8 md:grid-cols-[minmax(0,1fr)_auto] md:items-end md:gap-16">
          <div>
            <h2 id="cases-cta-title" className="text-h2 max-w-[20ch] text-ink">
              {cta.title}
            </h2>
            <p className="mt-4 max-w-[52ch] text-slate">{cta.body}</p>
          </div>
          <Button href={cta.primary.href}>{cta.primary.label}</Button>
        </div>
      </Section>
    </>
  );
}
