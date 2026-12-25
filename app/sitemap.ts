import type { MetadataRoute } from "next";
import { DOMAIN } from "@/app/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/rules", "/story", "/support", "/privacy"].map((path) => ({
    url: `https://${DOMAIN}${path}`,
  }));
}
