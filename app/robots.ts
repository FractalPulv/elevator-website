import type { MetadataRoute } from "next";
import { DOMAIN } from "@/app/lib/site";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `https://${DOMAIN}/sitemap.xml`,
  };
}
