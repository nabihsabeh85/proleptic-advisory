import type { Metadata } from "next";
import { Section } from "@/components/Section";
import { site } from "@/content/site";
import { env } from "@/lib/env";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: site.privacy.metadata.title,
  description: site.privacy.metadata.description,
  path: "/privacy",
});

export default function PrivacyPage() {
  const { title, lastUpdatedLabel, lastUpdated, sections, contactLine } = site.privacy;

  return (
    <Section reveal={false} labelledBy="privacy-title">
      <div className="max-w-[720px]">
        <h1 id="privacy-title" className="text-display">
          {title}
        </h1>
        <p className="text-small mt-4">
          {lastUpdatedLabel}: {lastUpdated}
        </p>
        <div className="mt-12 space-y-10">
          {sections.map((section, index) => (
            <section key={section.heading} aria-labelledby={`privacy-section-${index}`}>
              <h2 id={`privacy-section-${index}`} className="text-h3">
                {section.heading}
              </h2>
              {section.body.map((paragraph) => (
                <p key={paragraph} className="measure mt-3">
                  {paragraph}
                </p>
              ))}
            </section>
          ))}
        </div>
        <p className="mt-10">
          {contactLine}{" "}
          <a className="link font-semibold" href={`mailto:${env.contactEmail}`}>
            {env.contactEmail}
          </a>
        </p>
      </div>
    </Section>
  );
}
