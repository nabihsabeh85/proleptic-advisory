import { Button } from "@/components/Button";
import { CaseIndex } from "@/components/CaseIndex";
import { DotList } from "@/components/DotList";
import { Figure } from "@/components/Figure";
import { RuleList } from "@/components/RuleList";
import { Section } from "@/components/Section";
import { SplitSection } from "@/components/SplitSection";
import type { ServicePage } from "@/content/site";

export function ServicePageLayout({ page }: { page: ServicePage }) {
  const { hero, outcomes, photo, offerings, process, proof, cta } = page;
  return (
    <>
      <Section
        reveal={false}
        labelledBy="service-title"
        className="pt-14 pb-16 md:pt-24 md:pb-24"
      >
        <div className="grid gap-12 md:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] md:gap-20">
          <div>
            <p className="index-number uppercase">{hero.eyebrow}</p>
            <h1 id="service-title" className="text-display mt-7 max-w-[18ch]">
              {hero.title}
            </h1>
            <p className="text-body-lg mt-8 max-w-[52ch]">{hero.body}</p>
            <Button href={hero.cta.href} className="mt-10">
              {hero.cta.label}
            </Button>
          </div>
          <div className="rule pt-6 md:mt-3">
            <h2 className="running-head">{outcomes.title}</h2>
            <DotList items={outcomes.items} className="mt-6 text-[16px]" />
          </div>
        </div>
      </Section>

      {photo ? (
        <div className="container-page pb-16 md:pb-24">
          <Figure photo={photo} ratio="wide" />
        </div>
      ) : null}

      <SplitSection id="offerings" title={offerings.title} intro={offerings.body}>
        <RuleList items={offerings.items} columns={2} />
      </SplitSection>

      {process ? (
        <SplitSection id="process" title={process.title}>
          <RuleList items={process.steps} numbered />
        </SplitSection>
      ) : null}

      {proof ? (
        <SplitSection
          id="proof"
          eyebrow={proof.eyebrow}
          title={proof.title}
          tone="ink"
          divider={false}
        >
          <CaseIndex slugs={proof.slugs} tone="dark" />
        </SplitSection>
      ) : null}

      <Section labelledBy="service-cta-title">
        <div className="grid gap-8 md:grid-cols-[minmax(0,1fr)_auto] md:items-end md:gap-16">
          <div>
            <h2 id="service-cta-title" className="text-h2 max-w-[20ch]">
              {cta.title}
            </h2>
            <p className="mt-4 max-w-[52ch]">{cta.body}</p>
          </div>
          <Button href={cta.primary.href}>{cta.primary.label}</Button>
        </div>
      </Section>
    </>
  );
}
