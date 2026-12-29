import type { Metadata } from "next";

type Page = { title: string; social: string; description: string; path: string; type?: "website" | "article" | "profile"; image?: { url: string; width: number; height: number; alt: string } };

/** Title, description, canonical and share cards for an inner page. */
export function pageMeta({ title, social, description, path, type = "website", image }: Page): Metadata {
  const images = [image ?? { url: "/opengraph-image.png", width: 1200, height: 630, alt: "Malhar Mahajan, software engineer, beside a chrome M² monogram" }];
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { title: social, description, url: path, siteName: "Malhar Mahajan", locale: "en_CA", type, images },
    twitter: { card: "summary_large_image", title: social, description, images },
  };
}
