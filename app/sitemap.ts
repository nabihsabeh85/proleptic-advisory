import type { MetadataRoute } from "next";
import { env } from "@/lib/env";

export const dynamic = "force-static";

const PATHS = [
  "/",
  "/solutions",
  "/training",
  "/support",
  "/case-studies",
  "/scorecard",
  "/about",
  "/contact",
  "/privacy",
] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return PATHS.map((path) => ({
    url: new URL(path, env.siteUrl).toString(),
    lastModified,
    changeFrequency: path === "/privacy" ? "yearly" : "monthly",
    priority: path === "/" ? 1 : 0.7,
  }));
}
