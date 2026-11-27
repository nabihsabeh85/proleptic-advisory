import type { Metadata } from "next";
import { Button } from "@/components/Button";
import { Section } from "@/components/Section";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: site.notFound.metadata.title,
  description: site.notFound.metadata.description,
  robots: { index: false, follow: true },
};

export default function NotFound() {
  const copy = site.notFound;
  return (
    <Section reveal={false} labelledBy="not-found-title" className="min-h-[60vh]">
      <h1 id="not-found-title" className="text-display max-w-[16ch]">
        {copy.title}
      </h1>
      <p className="text-body-lg measure mt-6">{copy.body}</p>
      <div className="mt-10 flex flex-col gap-4 sm:flex-row">
        <Button href="/">{copy.home}</Button>
        <Button href="/scorecard" variant="secondary">
          {copy.scorecard}
        </Button>
      </div>
    </Section>
  );
}
