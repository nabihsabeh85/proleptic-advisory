import type { Metadata } from "next";
import { Button } from "@/components/Button";
import { CaseStudies } from "@/components/CaseStudies";
import { DotList } from "@/components/DotList";
import { Eyebrow } from "@/components/Eyebrow";
import { FeatureGrid } from "@/components/FeatureGrid";
import { Headshot } from "@/components/Headshot";
import { Hero } from "@/components/Hero";
import { LevelsDiagram } from "@/components/LevelsDiagram";
import { Section } from "@/components/Section";
import { StatCallout } from "@/components/StatCallout";
import { StepCards } from "@/components/StepCards";
import { site } from "@/content/site";
import { env } from "@/lib/env";
import { professionalServiceJsonLd } from "@/lib/jsonld";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: site.home.metadata.title,
  description: site.home.metadata.description,
  path: "/",
});

export default function HomePage() {
  const {
    problem,
    levels,
    howItWorks,
    whatWeBuild,
    whyProleptic,
    speakingBand,
    finalCta,
  } = site.home;
  const hasAchievements = whyProleptic.achievements.length > 0;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: professionalServiceJsonLd() }}
      />
      <Hero />

      <Section labelledBy="problem-title">
        <div className="grid items-start gap-12 md:grid-cols-2 md:gap-16">
          <div>
            <Eyebrow>{problem.eyebrow}</Eyebrow>
            <h2 id="problem-title" className="text-h2 mt-4">
              {problem.title}
            </h2>
            <DotList items={problem.points} className="mt-8" />
          </div>
          <StatCallout
            value={problem.stat}
            text={problem.statText}
            source={problem.source}
            sourceHref={problem.sourceHref}
          />
        </div>
      </Section>

      <Section labelledBy="levels-title" divider>
        <Eyebrow>{levels.eyebrow}</Eyebrow>
        <h2 id="levels-title" className="text-h2 mt-4">
          {levels.title}
        </h2>
        <LevelsDiagram className="mt-12" />
        <p className="measure mt-10">{levels.note}</p>
        <Button href={levels.cta.href} className="mt-6">
          {levels.cta.label}
        </Button>
      </Section>

      <Section labelledBy="how-title" divider>
        <Eyebrow>{howItWorks.eyebrow}</Eyebrow>
        <h2 id="how-title" className="text-h2 mt-4">
          {howItWorks.title}
        </h2>
        <div className="mt-12">
          <StepCards steps={howItWorks.steps} />
        </div>
      </Section>

      <Section labelledBy="build-title" divider>
        <Eyebrow>{whatWeBuild.eyebrow}</Eyebrow>
        <h2 id="build-title" className="text-h2 mt-4 max-w-[24ch]">
          {whatWeBuild.title}
        </h2>
        <div className="mt-12">
          <FeatureGrid items={whatWeBuild.items} />
        </div>
        <p className="measure mt-10">{whatWeBuild.note}</p>
      </Section>

      <Section labelledBy="why-title" divider>
        <div className="grid items-center gap-12 md:grid-cols-[minmax(0,400px)_1fr] md:gap-16">
          <Headshot alt={whyProleptic.headshotAlt} className="max-w-[400px]" />
          <div>
            <Eyebrow>{whyProleptic.eyebrow}</Eyebrow>
            <h2 id="why-title" className="text-h2 mt-4">
              {whyProleptic.title}
            </h2>
            <p className="measure mt-6">{whyProleptic.body}</p>
            {hasAchievements ? (
              <DotList items={whyProleptic.achievements} className="mt-8" />
            ) : null}
            <p className="text-small mt-8 italic">{whyProleptic.nameNote}</p>
            <p className="mt-6">
              <a
                className="link inline-flex min-h-11 items-center font-semibold"
                href={whyProleptic.link.href}
              >
                {whyProleptic.link.label}
              </a>
            </p>
          </div>
        </div>
      </Section>

      <CaseStudies items={site.caseStudies} />

      <Section tone="ink" labelledBy="speaking-band-title">
        <div className="grid items-center gap-8 md:grid-cols-[1fr_auto] md:gap-16">
          <div>
            <h2 id="speaking-band-title" className="text-h2 max-w-[20ch] text-paper">
              {speakingBand.title}
            </h2>
            <p className="measure mt-4 text-paper">{speakingBand.body}</p>
          </div>
          <div>
            <Button href={speakingBand.cta.href} variant="onDark">
              {speakingBand.cta.label}
            </Button>
          </div>
        </div>
      </Section>

      <Section labelledBy="final-cta-title">
        <h2 id="final-cta-title" className="text-h2 max-w-[24ch]">
          {finalCta.title}
        </h2>
        <div className="mt-8 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:gap-8">
          <Button href={finalCta.primary.href}>{finalCta.primary.label}</Button>
          <a
            className="link inline-flex min-h-11 items-center font-semibold"
            href={env.bookingReview}
            {...(/^https?:/i.test(env.bookingReview)
              ? { target: "_blank", rel: "noopener noreferrer" }
              : {})}
          >
            {finalCta.secondary.label}
          </a>
        </div>
      </Section>
    </>
  );
}
