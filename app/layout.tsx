import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { Providers } from "@/components/providers";
import { Command } from "@/components/site/Command";
import { Footer } from "@/components/site/Footer";
import { Nav } from "@/components/site/Nav";
import { site } from "@/lib/content";

const archivo = localFont({
  src: "./fonts/archivo.woff2",
  weight: "100 900",
  variable: "--font-archivo",
  display: "swap",
  adjustFontFallback: "Arial",
  declarations: [{ prop: "font-stretch", value: "62% 125%" }],
});

const title = "Malhar Mahajan | Software Engineer, AI and Business Automation";
const description =
  "Computer Science co-op student at Dalhousie building full-stack software, Microsoft Power Platform automation, data systems and AI. Founder of M², an independent technology studio in Halifax.";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: title, template: "%s | Malhar Mahajan" },
  description,
  applicationName: "Malhar Mahajan",
  authors: [{ name: site.fullName, url: site.url }],
  creator: site.fullName,
  keywords: ["Malhar Mahajan", "Software Engineer", "Full-Stack Developer", "AI Training and Evaluation", "Systems and Data Analyst", "Business Automation", "Microsoft Power Platform", "M² Technology Studio", "Dalhousie Computer Science", "Halifax"],
  alternates: { canonical: "/" },
  openGraph: { title, description, url: "/", siteName: "Malhar Mahajan", type: "website", locale: "en_CA" },
  twitter: { card: "summary_large_image", title, description },
};

export const viewport: Viewport = { themeColor: "#E6E7E2", colorScheme: "light" };

const SHOW_ALL = "[data-rv]{opacity:1!important;transform:none!important}[data-rv-cover]{display:none!important}";

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${site.url}/#malhar`,
      name: site.name,
      alternateName: site.fullName,
      url: site.url,
      image: `${site.url}/photos/optimized/professional-headshot.webp`,
      jobTitle: "Software Engineer and Computer Science co-op student",
      email: `mailto:${site.email}`,
      address: { "@type": "PostalAddress", addressLocality: "Halifax", addressRegion: "NS", addressCountry: "CA" },
      affiliation: { "@type": "CollegeOrUniversity", name: "Dalhousie University" },
      knowsAbout: ["Software engineering", "Full-stack development", "Business automation", "Microsoft Power Platform", "Data analysis", "AI model evaluation"],
      sameAs: [site.github, site.linkedin],
    },
    { "@type": "WebSite", "@id": `${site.url}/#site`, url: site.url, name: site.name, author: { "@id": `${site.url}/#malhar` } },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-CA" className={archivo.variable}>
      <body>
        <noscript>
          <style>{SHOW_ALL}</style>
        </noscript>
        {/* If the page's scripts never arrive, reveal everything that was waiting to animate in. */}
        <script dangerouslySetInnerHTML={{ __html: `setTimeout(function(){if(!window.__awake){var s=document.createElement("style");s.id="show-all";s.textContent=${JSON.stringify(SHOW_ALL)};document.head.appendChild(s)}},5000)` }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <Providers>
          <Nav />
          <main id="main">{children}</main>
          <Footer />
          <Command />
        </Providers>
      </body>
    </html>
  );
}
