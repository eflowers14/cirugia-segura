import type { MetadataRoute } from "next";
import { procedures } from "@/content/procedures";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const publicPaths = [
    "",
    "/procedimientos",
    "/citas",
    "/contacto",
    ...procedures.map(({ slug }) => `/procedimientos/${slug}`),
  ];

  return publicPaths.map((path) => ({
    url: new URL(path, site.url).toString(),
  }));
}