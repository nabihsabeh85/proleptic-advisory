import type { Metadata } from "next";
import { ServicePageLayout } from "@/components/ServicePageLayout";
import { site } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: site.solutions.metadata.title,
  description: site.solutions.metadata.description,
  path: "/solutions",
});

export default function SolutionsPage() {
  return <ServicePageLayout page={site.solutions} />;
}
