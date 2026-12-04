import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://ricdongroup.com";
  const routes = [
    "", "/about", "/ecosystem", "/divisions",
    "/divisions/ai", "/divisions/music", "/divisions/film", "/divisions/media",
    "/technology", "/governance", "/contact",
    "/privacy", "/cookies", "/terms", "/intellectual-property",
  ];
  return routes.map((r) => ({
    url: `${base}${r}`,
    lastModified: new Date(),
    changeFrequency: r === "" ? "weekly" : "monthly",
    priority: r === "" ? 1 : 0.8,
  }));
}