import type { Metadata } from "next";
import { ServicePageLayout } from "@/components/ServicePageLayout";
import { site } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: site.support.metadata.title,
  description: site.support.metadata.description,
  path: "/support",
});

export default function SupportPage() {
  return <ServicePageLayout page={site.support} />;
}
