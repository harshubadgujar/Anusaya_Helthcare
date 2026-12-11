import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site";
import { servicePages } from "@/lib/servicePages";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: siteUrl, changeFrequency: "monthly", priority: 1 },
    ...servicePages.map((service) => ({ url: `${siteUrl}/services/${service.slug}`, changeFrequency: "monthly" as const, priority: 0.8 })),
  ];
}
