import type { MetadataRoute } from "next";
import { getSiteUrl } from "@/lib/siteUrl";

export default function robots(): MetadataRoute.Robots {
  const baseUrl = getSiteUrl();

  return {
    sitemap: `${baseUrl}/sitemap.xml`,
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/login", "/register"],
    },
  };
}
