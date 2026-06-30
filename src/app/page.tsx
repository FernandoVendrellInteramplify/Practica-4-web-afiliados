import Hero from "@/components/home/Hero";
import FeaturedCarousel from "@/components/home/FeaturedCarousel";
import { getFeaturedMonitors } from "@/lib/repositories/monitor.repository";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Los Mejores Monitores 2026 | Reviews y Comparativas",
  description:
    "Descubre los mejores monitores Gaming, OLED, 4K y Ultrawide. Reviews independientes, comparativas y las mejores ofertas actualizadas.",
  keywords: [
    "mejores monitores",
    "monitor gaming",
    "monitor oled",
    "monitor 4k",
    "comparativa monitores",
    "reviews monitores",
  ],
  alternates: {
    canonical: "https://mejore-monitores.com",
  },
  openGraph: {
    title: "Los Mejores Monitores 2026",
    description:
      "Reviews profesionales y comparativas de monitores.",
    url: "https://mejore-monitores.com",
    siteName: "Los Mejores Monitores",
    locale: "es_ES",
    type: "website",
  },
};

export default function HomePage() {
  const monitors = getFeaturedMonitors();
  const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "Los Mejores Monitores",
  url: "https://mejore-monitores.com",
  description:
    "Reviews y comparativas de monitores gaming, OLED, IPS y 4K.",
  };

  return (
    <>
      <Hero featuredMonitor={monitors[0]} />

      <div id="destacados">
        <FeaturedCarousel monitors={monitors} />
      </div>
      <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(jsonLd),
      }}/>
    </>
  );
}