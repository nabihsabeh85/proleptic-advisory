const trimmed = (value: string | undefined): string => (value ?? "").trim();

export const env = {
  siteUrl: trimmed(process.env.NEXT_PUBLIC_SITE_URL) || "https://prolepticadvisory.com",
  formScorecard: trimmed(process.env.NEXT_PUBLIC_FORM_SCORECARD),
  formContact: trimmed(process.env.NEXT_PUBLIC_FORM_CONTACT),
  bookingReview: trimmed(process.env.NEXT_PUBLIC_BOOKING_URL_REVIEW) || "/contact",
  analyticsToken: trimmed(process.env.NEXT_PUBLIC_CF_ANALYTICS_TOKEN),
  contactEmail:
    trimmed(process.env.NEXT_PUBLIC_CONTACT_EMAIL) || "hello@prolepticadvisory.com",
  linkedinUrl: trimmed(process.env.NEXT_PUBLIC_LINKEDIN_URL),
} as const;

export const isExternal = (href: string): boolean => /^https?:\/\//i.test(href);

export const fill = (template: string, values: Record<string, string | number>): string =>
  template.replace(/\{(\w+)\}/g, (_, key: string) => String(values[key] ?? ""));
