import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/Button";
import { CaseExplorer } from "@/components/CaseExplorer";
import { Figure } from "@/components/Figure";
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

      {/* The letter and its enclosed statement */}
      <Hero />

      {/* What we do */}
      <Section labelledBy="services-title" divider>
        <ServiceTabs />
      </Section>

      {/* Before and after, on an enclosed sheet */}
      <Section labelledBy="cases-title" divider>
        <CaseExplorer />
      </Section>

      {/* A plate between the proof and the form */}
      <Section labelledBy="plate-title" divider>
        <div className="grid gap-10 md:grid-cols-[minmax(0,340px)_minmax(0,1fr)] md:gap-20">
          <div className="md:sticky md:top-28 md:self-start">
            <h2 id="plate-title" className="text-h2">
              {howWeWork.title}
            </h2>
            <ol role="list" className="mt-10">
              {howWeWork.steps.map((step, index) => (
                <li
                  key={step.title}
                  className="rule-soft grid grid-cols-[88px_1fr] gap-4 py-4"
                >
                  <span className="index-number pt-1">{step.when}</span>
                  <span>
                    <span className="text-h3 block">
                      <span className="sr-only">Step {index + 1}: </span>
                      {step.title}
                    </span>
                    <span className="mt-1 block text-slate">{step.body}</span>
                  </span>
                </li>
              ))}
            </ol>
          </div>
          <Figure
            photo={site.photos.home}
            className="max-w-[560px] md:justify-self-end"
          />
        </div>
      </Section>

      {/* The visitor's own number, on a printed form */}
      <Section labelledBy="estimator-title" divider>
        <HoursEstimator />
      </Section>

      {/* Why us */}
      <Section labelledBy="why-title" divider>
        <div className="grid gap-10 md:grid-cols-[minmax(0,340px)_minmax(0,1fr)] md:gap-20">
          <div className="md:sticky md:top-28 md:self-start">
            <h2 id="why-title" className="text-h2">
              {whyProleptic.title}
            </h2>
            <Link
              href={whyProleptic.link.href}
              className="index-number mt-6 inline-flex min-h-11 items-center border-b border-coral pb-px text-ink no-underline"
            >
              {whyProleptic.link.label}
            </Link>
          </div>
          <RuleList items={whyProleptic.points} columns={2} />
        </div>
      </Section>

      {/* Close: the letter's sign-off */}
      <Section labelledBy="final-cta-title" divider>
        <div className="grid gap-8 md:grid-cols-[minmax(0,1fr)_auto] md:items-end md:gap-20">
          <div>
            <h2 id="final-cta-title" className="text-h2 max-w-[20ch]">
              {finalCta.title}
            </h2>
            <p className="mt-5 max-w-[48ch] text-slate">{finalCta.body}</p>
          </div>
          <Button href={finalCta.primary.href}>{finalCta.primary.label}</Button>
        </div>
      </Section>
    </>
  );
}
