import type { Metadata } from "next";
import { Button } from "@/components/Button";
import { DotList } from "@/components/DotList";
import { Headshot } from "@/components/Headshot";
import { Section } from "@/components/Section";
import { site } from "@/content/site";
import { env } from "@/lib/env";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: site.about.metadata.title,
  description: site.about.metadata.description,
  path: "/about",
});

export default function AboutPage() {
  const { intro, experience, credentials, howIWork, theName, cta } = site.about;

  return (
    <>
      <Section reveal={false} labelledBy="about-title">
        <div className="grid items-center gap-12 md:grid-cols-[minmax(0,400px)_1fr] md:gap-16">
          <Headshot
            alt={site.home.whyProleptic.headshotAlt}
            priority
            className="max-w-[400px]"
          />
          <div>
            <h1 id="about-title" className="text-display">
              {intro.title}
            </h1>
            <p className="mt-3 font-serif text-[22px] text-slate md:text-[26px]">
              {intro.subtitle}
            </p>
            <p className="measure mt-8">{intro.body}</p>
          </div>
        </div>
      </Section>

      {experience.achievements.length > 0 ? (
        <Section labelledBy="experience-title" divider>
          <h2 id="experience-title" className="text-h2">
            {experience.title}
          </h2>
          <DotList items={experience.achievements} className="mt-8" />
        </Section>
      ) : null}

      {credentials.items.length > 0 ? (
        <Section labelledBy="credentials-title" divider>
          <h2 id="credentials-title" className="text-h2">
            {credentials.title}
          </h2>
          <DotList items={credentials.items} className="mt-8" />
        </Section>
      ) : null}

      <Section labelledBy="how-i-work-title" divider>
        <h2 id="how-i-work-title" className="text-h2">
          {howIWork.title}
        </h2>
        <DotList items={howIWork.points} className="mt-8" />
      </Section>

      <Section labelledBy="the-name-title" divider>
        <h2 id="the-name-title" className="text-h2">
          {theName.title}
        </h2>
        <p className="text-body-lg measure mt-6">{theName.body}</p>
      </Section>

      <Section tone="ink">
        <div className="flex flex-col gap-4 sm:flex-row">
          <Button href={env.bookingReview} variant="onDark">
            {cta.book}
          </Button>
          <Button
            href={cta.scorecard.href}
            variant="secondary"
            className="border-paper text-paper hover:bg-slate"
          >
            {cta.scorecard.label}
          </Button>
        </div>
      </Section>
    </>
  );
}
