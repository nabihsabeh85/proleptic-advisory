import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/Button";
import { DotList } from "@/components/DotList";
import { Figure } from "@/components/Figure";
import { FirmLetter } from "@/components/FirmLetter";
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
  const { intro, facts, beliefs, refusals, fit, whatWeDo, whereWeWork, cta } = site.about;

  return (
    <>
      {/* The claim, the firm's letter, and the facts pinned in the margin */}
      <section
        aria-labelledby="about-title"
        className="bg-white pt-14 pb-20 md:pt-24 md:pb-28"
      >
        <div className="container-page">
          <div className="grid gap-14 md:grid-cols-[minmax(0,1fr)_240px] md:gap-x-20 md:gap-y-24 lg:grid-cols-[minmax(0,1fr)_260px] lg:gap-x-28">
            <div className="max-w-[640px] min-w-0 md:ml-[clamp(0px,8vw,120px)]">
              <h1 id="about-title" className="text-display">
                {intro.title}
              </h1>
              <p className="text-body-lg mt-8 text-slate">{intro.body}</p>
            </div>

            <aside
              aria-label={facts.title}
              className="order-last md:sticky md:top-24 md:order-none md:row-span-2 md:self-start md:pt-3"
            >
              <dl className="border-t border-ink">
                {facts.items.map((fact) => (
                  <div key={fact.label} className="border-b border-mist py-4">
                    <dt className="index-number">{fact.label}</dt>
                    <dd className="mt-1.5 text-ink">{fact.value}</dd>
                  </div>
                ))}
              </dl>
            </aside>

            <FirmLetter className="min-w-0" />
          </div>
        </div>
      </section>

      <SplitSection id="beliefs" title={beliefs.title}>
        <RuleList items={beliefs.items} columns={2} />
      </SplitSection>

      {/* Refusals read across: the line we hold, then what we do instead */}
      <SplitSection id="refusals" title={refusals.title}>
        <dl className="border-t border-ink">
          {refusals.items.map((item) => (
            <div
              key={item.title}
              className="grid gap-2 border-b border-mist py-6 md:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] md:gap-12 md:py-7"
            >
              <dt className="text-h3">{item.title}</dt>
              <dd className="text-slate md:pt-1.5">{item.body}</dd>
            </div>
          ))}
        </dl>
      </SplitSection>

      <SplitSection id="fit" title={fit.title}>
        <div className="grid gap-12 sm:grid-cols-2 md:gap-16">
          <div className="rule pt-5">
            <h3 className="index-number text-ink">{fit.yes.title}</h3>
            <DotList items={fit.yes.items} className="mt-6" />
          </div>
          <div className="rule-soft pt-5">
            <h3 className="index-number">{fit.no.title}</h3>
            <DotList items={fit.no.items} className="mt-6" />
            <Link
              href={fit.no.link.href}
              className="index-number mt-6 inline-flex min-h-11 items-center border-b border-coral pb-px text-ink no-underline"
            >
              {fit.no.link.label}
            </Link>
          </div>
        </div>
      </SplitSection>

      <SplitSection id="what-we-do" title={whatWeDo.title}>
        <RuleList
          items={whatWeDo.items.map((item, index) => ({
            ...item,
            link: { label: site.nav[index].label, href: site.nav[index].href },
          }))}
          numbered
        />
      </SplitSection>

      <SplitSection id="where" title={whereWeWork.title}>
        <p className="text-body-lg max-w-[56ch]">{whereWeWork.body}</p>
        <Figure photo={site.photos.about} ratio="wide" className="mt-12" />
      </SplitSection>

      <Section labelledBy="about-cta-title" divider>
        <div className="grid gap-8 md:grid-cols-[minmax(0,1fr)_auto] md:items-end md:gap-20">
          <div>
            <h2 id="about-cta-title" className="text-h2 max-w-[20ch]">
              {cta.title}
            </h2>
            <p className="mt-5 max-w-[48ch] text-slate">{cta.body}</p>
          </div>
          <div className="flex flex-col items-start gap-5 sm:flex-row sm:items-center sm:gap-9">
            <Button href={env.bookingReview}>{cta.book}</Button>
            <Link
              href={cta.scorecard.href}
              className="index-number inline-flex min-h-11 items-center border-b border-transparent pb-px text-ink no-underline hover:border-coral"
            >
              {cta.scorecard.label}
            </Link>
          </div>
        </div>
      </Section>
    </>
  );
}
