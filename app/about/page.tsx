import type { Metadata } from "next";
import { Button } from "@/components/Button";
import { DotList } from "@/components/DotList";
import { Figure } from "@/components/Figure";
import { RuleList } from "@/components/RuleList";
import { Section } from "@/components/Section";
import { SplitSection } from "@/components/SplitSection";
import { site } from "@/content/site";
import { env } from "@/lib/env";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: site.about.metadata.title,
  description: site.about.metadata.description,
  path: "/about",
});

export default function AboutPage() {
  const { intro, whatWeDo, howWeWork, whereWeWork, theName, cta } = site.about;

  return (
    <>
      <Section
        reveal={false}
        labelledBy="about-title"
        className="pt-14 pb-16 md:pt-24 md:pb-24"
      >
        <p className="index-number uppercase">{intro.eyebrow}</p>
        <h1 id="about-title" className="text-display mt-7 max-w-[16ch]">
          {intro.title}
        </h1>
        <p className="text-body-lg mt-10 max-w-[60ch] md:ml-[calc(100%/12*5)]">
          {intro.body}
        </p>
      </Section>

      <div className="container-page pb-16 md:pb-24">
        <Figure photo={site.photos.about} ratio="wide" priority />
      </div>

      <SplitSection id="what-we-do" title={whatWeDo.title}>
        <RuleList
          items={whatWeDo.items.map((item, index) => ({
            ...item,
            link: { label: site.nav[index].label, href: site.nav[index].href },
          }))}
          numbered
        />
      </SplitSection>

      <SplitSection id="how-we-work" title={howWeWork.title}>
        <DotList items={howWeWork.points} />
      </SplitSection>

      <SplitSection id="where" title={whereWeWork.title}>
        <p className="text-body-lg max-w-[56ch]">{whereWeWork.body}</p>
      </SplitSection>

      <SplitSection id="the-name" title={theName.title}>
        <p className="text-body-lg max-w-[56ch]">{theName.body}</p>
      </SplitSection>

      <Section tone="ink" divider={false}>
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
