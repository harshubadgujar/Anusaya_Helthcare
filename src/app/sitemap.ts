import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site";
import { servicePages } from "@/lib/servicePages";
import { realServicePhotos } from "@/lib/realServicePhotos";
import { constructionPath, constructionPhotos } from "@/lib/constructionServices";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: siteUrl, changeFrequency: "monthly", priority: 1, images: realServicePhotos.map(photo => `${siteUrl}${photo.src}`) },
    { url: `${siteUrl}${constructionPath}`, changeFrequency: "monthly", priority: 0.8, images: constructionPhotos.map(photo => `${siteUrl}${photo.src}`) },
    ...servicePages.map((service) => ({ url: `${siteUrl}/services/${service.slug}`, changeFrequency: "monthly" as const, priority: 0.8, images: [`${siteUrl}${service.image}`] })),
  ];
}
