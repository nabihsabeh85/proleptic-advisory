import type { Metadata } from "next";
import { Scorecard } from "@/components/Scorecard";
import { Section } from "@/components/Section";
import { site } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: site.scorecard.metadata.title,
  description: site.scorecard.metadata.description,
  path: "/scorecard",
});

export default function ScorecardPage() {
  return (
    <Section reveal={false} className="min-h-[70vh] pt-[56px] md:pt-[88px]">
      <Scorecard />
    </Section>
  );
}
