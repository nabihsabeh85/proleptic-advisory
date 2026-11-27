import type { Metadata } from "next";
import { Button } from "@/components/Button";
import { DotList } from "@/components/DotList";
import { Eyebrow } from "@/components/Eyebrow";
import { HostQuotes } from "@/components/HostQuotes";
import { RunOfShowTable } from "@/components/RunOfShowTable";
import { Section } from "@/components/Section";
import { TalkRequestForm } from "@/components/TalkRequestForm";
import { site } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: site.speaking.metadata.title,
  description: site.speaking.metadata.description,
  path: "/speaking",
});

export default function SpeakingPage() {
  const { hero, benefits, runOfShow, goodFitFor, logistics } = site.speaking;

  return (
    <>
      <Section
        reveal={false}
        labelledBy="speaking-title"
        className="pb-[56px] md:pb-[80px]"
      >
        <Eyebrow>{hero.eyebrow}</Eyebrow>
        <h1 id="speaking-title" className="text-display mt-6 max-w-[24ch]">
          {hero.title}
        </h1>
        <p className="text-body-lg measure mt-6">{hero.body}</p>
        <Button href={hero.cta.href} className="mt-10">
          {hero.cta.label}
        </Button>
      </Section>

      {benefits.items.length > 0 ? (
        <Section labelledBy="benefits-title" divider>
          <h2 id="benefits-title" className="text-h2">
            {benefits.title}
          </h2>
          <DotList items={benefits.items} className="mt-8" />
        </Section>
      ) : null}

      {runOfShow.rows.length > 0 ? (
        <Section labelledBy="run-of-show-title" divider>
          <h2 id="run-of-show-title" className="text-h2">
            {runOfShow.title}
          </h2>
          <div className="mt-8 max-w-[800px]">
            <RunOfShowTable
              caption={runOfShow.title}
              minutesHeader={runOfShow.minutesHeader}
              segmentHeader={runOfShow.segmentHeader}
              rows={runOfShow.rows}
            />
          </div>
        </Section>
      ) : null}

      {goodFitFor.tags.length > 0 ? (
        <Section labelledBy="fit-title" divider>
          <h2 id="fit-title" className="text-h2">
            {goodFitFor.title}
          </h2>
          <ul role="list" className="mt-8 flex flex-wrap gap-3">
            {goodFitFor.tags.map((tag) => (
              <li
                key={tag}
                className="rounded-control border border-mist bg-white px-4 py-2 text-[16px] text-ink"
              >
                {tag}
              </li>
            ))}
          </ul>
        </Section>
      ) : null}

      {logistics.items.length > 0 ? (
        <Section labelledBy="logistics-title" divider>
          <h2 id="logistics-title" className="text-h2">
            {logistics.title}
          </h2>
          <ul role="list" className="mt-8 grid gap-x-12 gap-y-6 md:grid-cols-2">
            {logistics.items.map((item) => (
              <li key={item.label}>
                <strong className="font-semibold text-ink">{item.label}:</strong>{" "}
                {item.text}
              </li>
            ))}
          </ul>
        </Section>
      ) : null}

      <HostQuotes items={site.hostQuotes} />

      <Section id="request" tone="white" divider>
        <div className="max-w-[880px]">
          <TalkRequestForm />
        </div>
      </Section>
    </>
  );
}
