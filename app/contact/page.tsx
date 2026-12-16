import type { Metadata } from "next";
import { ContactForm } from "@/components/ContactForm";
import { Section } from "@/components/Section";
import { site } from "@/content/site";
import { env, isExternal } from "@/lib/env";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: site.contact.metadata.title,
  description: site.contact.metadata.description,
  path: "/contact",
});

type Option = { key: string; title: string; cta: string; href: string; detail?: string };

export default function ContactPage() {
  const { title, body, options } = site.contact;

  // Until a calendar link is set, the booking URL falls back to this page,
  // so the card would only reload it. Show it once the link is real.
  const cards: Option[] = [
    ...(isExternal(env.bookingReview)
      ? [
          {
            key: "book",
            title: options.book.title,
            cta: options.book.cta,
            href: env.bookingReview,
          },
        ]
      : []),
    {
      key: "email",
      title: options.email.title,
      cta: options.email.cta,
      href: `mailto:${env.contactEmail}`,
      detail: env.contactEmail,
    },
    ...(env.linkedinUrl
      ? [
          {
            key: "linkedin",
            title: options.linkedin.title,
            cta: options.linkedin.cta,
            href: env.linkedinUrl,
          },
        ]
      : []),
  ];

  return (
    <>
      <Section
        reveal={false}
        labelledBy="contact-title"
        className="pb-[56px] md:pb-[80px]"
      >
        <h1 id="contact-title" className="text-display">
          {title}
        </h1>
        <p className="text-body-lg measure mt-6">{body}</p>
        <ul role="list" className="mt-12 grid gap-6 md:grid-cols-3">
          {cards.map((card) => {
            const external = isExternal(card.href);
            return (
              <li key={card.key}>
                <a
                  href={card.href}
                  {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="group rule-soft flex h-full min-h-[160px] flex-col border-t py-6 pr-6 hover:border-ink"
                >
                  <span className="flex items-start justify-between gap-4">
                    <span className="text-h3">{card.title}</span>
                  </span>
                  {card.detail ? (
                    <span className="mt-2 break-all text-ink">{card.detail}</span>
                  ) : null}
                  <span className="mt-auto pt-6 font-semibold text-ink">
                    {card.cta}
                    {external ? (
                      <span className="sr-only"> {site.brand.opensInNewTab}</span>
                    ) : null}
                  </span>
                </a>
              </li>
            );
          })}
        </ul>
      </Section>

      <Section tone="white" divider>
        <div className="max-w-[720px]">
          <ContactForm />
        </div>
      </Section>
    </>
  );
}
