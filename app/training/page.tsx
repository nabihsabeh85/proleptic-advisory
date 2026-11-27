import type { Metadata } from "next";
import { ServicePageLayout } from "@/components/ServicePageLayout";
import { site } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: site.training.metadata.title,
  description: site.training.metadata.description,
  path: "/training",
});

export default function TrainingPage() {
  return <ServicePageLayout page={site.training} />;
}
