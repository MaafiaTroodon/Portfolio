import type { MetadataRoute } from "next";
import { site } from "@/lib/content";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/m2", "/projects/bullishai", "/experience/portucana", "/about"].map((p) => ({ url: `${site.url}${p}`, changeFrequency: "monthly", priority: p ? 0.8 : 1 }));
}
