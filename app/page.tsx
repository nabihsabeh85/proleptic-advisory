import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/Button";
import { CaseIndex } from "@/components/CaseIndex";
import { DotList } from "@/components/DotList";
import { Figure } from "@/components/Figure";
import { Hero } from "@/components/Hero";
import { LevelsDiagram } from "@/components/LevelsDiagram";
import { RuleList } from "@/components/RuleList";
import { Section } from "@/components/Section";
import { SplitSection } from "@/components/SplitSection";
import { site } from "@/content/site";
import { professionalServiceJsonLd } from "@/lib/jsonld";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: site.home.metadata.title,
  description: site.home.metadata.description,
  path: "/",
});

export default function HomePage() {
  const {
    pillars,
    problem,
    levels,
    howWeWork,
    whatWeBuild,
    whyProleptic,
    caseStudyBand,
    finalCta,
  } = site.home;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: professionalServiceJsonLd() }}
      />
      <Hero />

      {/* Services as a numbered table of contents */}
      <SplitSection id="pillars" eyebrow={pillars.eyebrow} title={pillars.title}>
        <RuleList items={pillars.items} numbered />
      </SplitSection>

      {/* The problem: argument on the left, one large figure on the right */}
      <Section labelledBy="problem-title" divider>
        <div className="grid gap-12 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] md:gap-20">
          <div>
            <p className="index-number uppercase">{problem.eyebrow}</p>
            <h2 id="problem-title" className="text-h2 mt-4 max-w-[18ch]">
              {problem.title}
            </h2>
            <DotList items={problem.points} className="mt-10" />
          </div>
          <figure className="rule pt-6 md:pt-8">
            <p className="numeral text-[88px] md:text-[128px]">{problem.stat}</p>
            <figcaption className="mt-6 max-w-[36ch]">
              <p className="text-ink">{problem.statText}</p>
              <p className="text-small mt-4">
                <a
                  className="link"
                  href={problem.sourceHref}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {problem.source}
                  <span className="sr-only"> {site.brand.opensInNewTab}</span>
                </a>
              </p>
            </figcaption>
          </figure>
        </div>
      </Section>

      {/* Method: four steps across, read like column headings */}
      <Section labelledBy="how-title" divider>
        <p className="index-number uppercase">{howWeWork.eyebrow}</p>
        <h2 id="how-title" className="text-h2 mt-4 max-w-[22ch]">
          {howWeWork.title}
        </h2>
        <ol
          role="list"
          className="mt-14 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4"
        >
          {howWeWork.steps.map((step, index) => (
            <li key={step.title} className="rule pt-5">
              <span className="index-number" aria-hidden="true">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-4 font-serif text-[26px] leading-[1.2] font-medium text-ink">
                <span className="sr-only">Step {index + 1}: </span>
                {step.title}
              </h3>
              <p className="mt-3 text-[16px]">{step.body}</p>
            </li>
          ))}
        </ol>
      </Section>

      {/* What we build: two ruled columns, no icons */}
      <SplitSection
        id="build"
        eyebrow={whatWeBuild.eyebrow}
        title={whatWeBuild.title}
        intro={whatWeBuild.note}
      >
        <RuleList items={whatWeBuild.items} columns={2} />
      </SplitSection>

      {/* Case studies: an index, dark */}
      <SplitSection
        id="cases"
        eyebrow={caseStudyBand.eyebrow}
        title={caseStudyBand.title}
        intro={caseStudyBand.body}
        tone="ink"
        divider={false}
      >
        <CaseIndex slugs={caseStudyBand.slugs} tone="dark" />
        <p className="mt-8">
          <Link
            href={caseStudyBand.cta.href}
            className="inline-flex min-h-11 items-center font-semibold text-paper underline decoration-coral decoration-2 underline-offset-[4px]"
          >
            {caseStudyBand.cta.label}
            <span aria-hidden="true" className="ml-2">
              →
            </span>
          </Link>
        </p>
      </SplitSection>

      {/* Maturity levels */}
      <Section labelledBy="levels-title">
        <div className="grid gap-8 md:grid-cols-[minmax(0,1fr)_auto] md:items-end">
          <div>
            <p className="index-number uppercase">{levels.eyebrow}</p>
            <h2 id="levels-title" className="text-h2 mt-4">
              {levels.title}
            </h2>
          </div>
          <p className="max-w-[40ch] md:text-right">{levels.note}</p>
        </div>
        <LevelsDiagram className="mt-14" />
        <Button href={levels.cta.href} variant="secondary" className="mt-12">
          {levels.cta.label}
        </Button>
      </Section>

      {/* Why: principles as a numbered list */}
      <SplitSection
        id="why"
        eyebrow={whyProleptic.eyebrow}
        title={whyProleptic.title}
        intro={whyProleptic.body}
      >
        <Figure photo={site.photos.home} className="mb-12" />
        <RuleList
          items={whyProleptic.points.map((point) => {
            const [title, ...rest] = point.split(". ");
            return { title, body: rest.join(". ") };
          })}
          numbered
        />
        <p className="mt-10 flex flex-wrap items-baseline gap-x-8 gap-y-3">
          <Link href={whyProleptic.link.href} className="link font-semibold">
            {whyProleptic.link.label}
          </Link>
          <span className="text-small italic">{whyProleptic.nameNote}</span>
        </p>
      </SplitSection>

      {/* Close */}
      <Section tone="ink" labelledBy="final-cta-title" divider={false}>
        <div className="grid gap-10 md:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] md:items-end md:gap-20">
          <div>
            <h2
              id="final-cta-title"
              className="text-h2 max-w-[18ch] text-paper md:text-[48px]"
            >
              {finalCta.title}
            </h2>
            <p className="mt-5 max-w-[48ch] text-mist">{finalCta.body}</p>
          </div>
          <div className="flex flex-col items-start gap-5 md:items-end">
            <Button href={finalCta.primary.href} variant="onDark">
              {finalCta.primary.label}
            </Button>
            <Link
              href={finalCta.secondary.href}
              className="inline-flex min-h-11 items-center font-semibold text-paper underline decoration-coral decoration-2 underline-offset-[4px]"
            >
              {finalCta.secondary.label}
            </Link>
          </div>
        </div>
      </Section>
    </>
  );
}
