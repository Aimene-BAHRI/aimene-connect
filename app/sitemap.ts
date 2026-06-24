import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://aimene-connect.vercel.app",
      changeFrequency: "weekly",
      priority: 1
    }
  ];
}
