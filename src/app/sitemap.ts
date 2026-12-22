import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://anvreealty.com";
  const routes = [
    "",
    "/about",
    "/business",
    "/business/development",
    "/business/investments",
    "/business/asset-aggregation",
    "/projects",
    "/industrial-logistics",
    "/healthcare-real-estate",
    "/redevelopment",
    "/land-plotting",
    "/investor-corridor",
    "/partnerships",
    "/insights",
    "/contact",
    "/legal/privacy-policy",
    "/legal/terms",
    "/legal/investment-disclaimer",
  ];

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : 0.8,
  }));
}
