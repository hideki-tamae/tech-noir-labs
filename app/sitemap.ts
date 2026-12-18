import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    "",
    "/resources",
    "/resources/ai-delegation",
    "/resources/ai-delegation-worksheet",
    "/services/ai-agent-automation",
    "/services/web-product-development",
    "/proof",
    "/company",
    "/privacy",
  ].map((p) => ({
    url: `${SITE_URL}${p}`,
  }));
}
