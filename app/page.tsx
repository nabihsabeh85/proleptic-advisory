import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/Button";
import { CaseExplorer } from "@/components/CaseExplorer";
import { Hero } from "@/components/Hero";
import { HoursEstimator } from "@/components/HoursEstimator";
import { RuleList } from "@/components/RuleList";
import { Section } from "@/components/Section";
import { ServiceTabs } from "@/components/ServiceTabs";
import { site } from "@/content/site";
import { professionalServiceJsonLd } from "@/lib/jsonld";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: site.home.metadata.title,
  description: site.home.metadata.description,
  path: "/",
});

export default function HomePage() {
  const { howWeWork, whyProleptic, finalCta } = site.home;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: professionalServiceJsonLd() }}
      />

      {/* 1. Claim and proof */}
      <Hero />

      {/* 2. What we do: one panel at a time */}
      <Section labelledBy="services-title" divider>
        <ServiceTabs />
      </Section>

      {/* 3. Proof you can explore */}
      <Section tone="ink" labelledBy="cases-title" divider={false}>
        <CaseExplorer />
      </Section>

      {/* 4. Their own number */}
      <Section labelledBy="estimator-title">
        <HoursEstimator />
      </Section>

      {/* 5. How it runs: a six-week timeline */}
      <Section labelledBy="how-title" divider>
        <p className="index-number uppercase">{howWeWork.eyebrow}</p>
        <h2 id="how-title" className="text-h2 mt-4 max-w-[22ch]">
          {howWeWork.title}
        </h2>
        <ol
          role="list"
          className="mt-12 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4"
        >
          {howWeWork.steps.map((step, index) => (
            <li key={step.title} className="rule relative pt-5">
              <span
                aria-hidden="true"
                className="dot absolute -top-[5px] left-0 size-2.5"
              />
              <p className="index-number uppercase">{step.when}</p>
              <h3 className="mt-3 font-serif text-[26px] leading-[1.2] font-medium text-ink">
                <span className="sr-only">Step {index + 1}: </span>
                {step.title}
              </h3>
              <p className="mt-2 text-[16px]">{step.body}</p>
            </li>
          ))}
        </ol>
      </Section>

      {/* 6. Why us */}
      <Section labelledBy="why-title" divider>
        <div className="grid gap-10 md:grid-cols-[minmax(0,320px)_minmax(0,1fr)] md:gap-16">
          <div>
            <p className="index-number uppercase">{whyProleptic.eyebrow}</p>
            <h2 id="why-title" className="text-h2 mt-4">
              {whyProleptic.title}
            </h2>
            <Link
              href={whyProleptic.link.href}
              className="link mt-6 inline-block font-semibold"
            >
              {whyProleptic.link.label}
            </Link>
          </div>
          <RuleList items={whyProleptic.points} numbered columns={2} />
        </div>
      </Section>

      {/* Close */}
      <Section tone="ink" labelledBy="final-cta-title" divider={false}>
        <div className="grid gap-8 md:grid-cols-[minmax(0,1fr)_auto] md:items-end md:gap-16">
          <div>
            <h2 id="final-cta-title" className="text-h2 max-w-[20ch] text-paper">
              {finalCta.title}
            </h2>
            <p className="mt-4 text-mist">{finalCta.body}</p>
          </div>
          <Button href={finalCta.primary.href} variant="onDark">
            {finalCta.primary.label}
          </Button>
        </div>
      </Section>
    </>
  );
}
