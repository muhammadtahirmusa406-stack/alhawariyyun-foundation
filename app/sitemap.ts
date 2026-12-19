import type { MetadataRoute } from "next";
import { getCanonicalSiteUrl } from "@/lib/site";

const siteUrl = getCanonicalSiteUrl();

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: siteUrl,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
