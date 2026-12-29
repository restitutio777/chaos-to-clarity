import type { MetadataRoute } from "next";
import { seiten, site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return seiten.map(({ pfad }) => ({ url: `${site.url}${pfad}` }));
}
