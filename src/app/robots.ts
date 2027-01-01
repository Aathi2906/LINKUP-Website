import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: 
      sitemap: "https://linkup-seo-test.vercel.app/sitemap.xml",
  };
}
