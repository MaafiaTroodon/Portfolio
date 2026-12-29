import { pageMeta } from "@/lib/meta";
import { StudioPage } from "@/components/home/StudioPage";
import { services, site } from "@/lib/content";

const description = "M² is an independent technology studio by Malhar Mahajan in Halifax: web development, business automation, data and business intelligence, and practical AI integration.";
export const metadata = pageMeta({
  title: "M², an independent technology studio",
  social: "M²: technology that moves businesses forward",
  description,
  path: "/m2",
  type: "website",
  image: { url: "/m2/opengraph-image.png", width: 1200, height: 630, alt: "M², technology that moves businesses forward" },
});

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "M² services",
  itemListElement: services.map((s, i) => ({
    "@type": "ListItem",
    position: i + 1,
    item: { "@type": "Service", name: s.title, description: s.line, provider: { "@id": `${site.url}/#malhar` }, areaServed: "Canada" },
  })),
};

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <StudioPage />
    </>
  );
}
