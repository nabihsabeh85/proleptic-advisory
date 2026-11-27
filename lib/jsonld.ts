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
    areaServed: [
      { "@type": "AdministrativeArea", name: "Miami-Dade County" },
      { "@type": "AdministrativeArea", name: "Broward County" },
      { "@type": "AdministrativeArea", name: "Palm Beach County" },
      { "@type": "AdministrativeArea", name: "Florida" },
    ],
    founder: { "@type": "Person", name: site.brand.founder },
    ...(env.linkedinUrl ? { sameAs: [env.linkedinUrl] } : {}),
  };
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
