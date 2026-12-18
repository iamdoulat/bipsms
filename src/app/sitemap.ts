import type { MetadataRoute } from "next";

const BASE_URL = "https://bipsms.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "",
    "/features",
    "/pricing",
    "/contact",
    "/api",
    "/mcp",
    "/status",
    "/privacy",
    "/terms",
    "/cookies",
  ];

  return routes.map((route) => ({
    url: `${BASE_URL}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "" || route === "/status" ? "daily" : "weekly",
    priority: route === "" ? 1 : 0.8,
  }));
}
