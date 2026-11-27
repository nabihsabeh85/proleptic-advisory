import { site } from "@/content/site";
import { env } from "@/lib/env";

export function professionalServiceJsonLd(): string {
  const data = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: site.brand.name,
    url: env.siteUrl,
    email: env.contactEmail,
    description: site.home.metadata.description,
    areaServed: "Worldwide",
    address: {
      "@type": "PostalAddress",
      addressRegion: "FL",
      addressCountry: "US",
    },
    knowsAbout: [
      "Artificial intelligence",
      "AI agents",
      "AI training",
      "Managed AI services",
    ],
    ...(env.linkedinUrl ? { sameAs: [env.linkedinUrl] } : {}),
  };
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
