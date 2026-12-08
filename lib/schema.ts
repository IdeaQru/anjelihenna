// Data terstruktur (schema.org JSON-LD). Hanya berisi fakta yang sudah dipastikan pemilik.
// Sengaja TIDAK ada: aggregateRating/review (testimoni di situs masih contoh — melanggar pedoman Google bila palsu),
// jam buka & koordinat geo (belum dikonfirmasi). Tambahkan setelah datanya asli.
import { mapsLink, site, siteUrl } from "@/lib/config";
import type { Faq } from "@/lib/faq";
import type { Service } from "@/lib/services";

export const businessId = `${siteUrl}/#business`;
const websiteId = `${siteUrl}/#website`;

const area = [
  { "@type": "City", name: "Madiun" },
  { "@type": "AdministrativeArea", name: "Kabupaten Madiun" },
];

export const siteGraph = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": websiteId,
      url: siteUrl,
      name: `${site.name} Madiun`,
      inLanguage: "id-ID",
      publisher: { "@id": businessId },
    },
    {
      "@type": ["BeautySalon", "LocalBusiness"],
      "@id": businessId,
      name: site.name,
      alternateName: [`${site.name} Madiun`, "anjelihennamadiun__"],
      description:
        "Jasa henna pengantin, henna pesta, nail art, dan nail extension di Madiun. Henna art sejak 2017.",
      url: siteUrl,
      image: [`${siteUrl}/images/henna-5.jpg`, `${siteUrl}/images/nail-6.jpg`],
      telephone: `+${site.whatsapp}`,
      foundingDate: site.since,
      priceRange: "Mulai Rp 300.000",
      address: {
        "@type": "PostalAddress",
        streetAddress: "Dusun II RT 09 RW 03 No. 23, Dusun I, Ngetrep",
        addressLocality: "Jiwan",
        addressRegion: "Jawa Timur",
        postalCode: "63161",
        addressCountry: "ID",
      },
      areaServed: area,
      hasMap: mapsLink,
      sameAs: [site.instagramUrl],
      knowsAbout: ["Henna pengantin", "Henna art", "Nail art", "Nail extension", "Mehndi"],
      contactPoint: {
        "@type": "ContactPoint",
        telephone: `+${site.whatsapp}`,
        contactType: "customer service",
        availableLanguage: ["id"],
      },
    },
  ],
};

export const serviceSchema = (s: Service) => ({
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": `${siteUrl}/layanan/${s.slug}#service`,
  name: `${s.name} Madiun`,
  serviceType: s.name,
  description: s.metaDescription,
  url: `${siteUrl}/layanan/${s.slug}`,
  image: `${siteUrl}${s.cover.src}`,
  provider: { "@id": businessId },
  areaServed: area,
  ...(s.priceFrom
    ? {
        offers: {
          "@type": "Offer",
          priceCurrency: "IDR",
          priceSpecification: { "@type": "PriceSpecification", minPrice: s.priceFrom, priceCurrency: "IDR" },
          description: "Harga mulai dari",
        },
      }
    : {}),
});

export const breadcrumbSchema = (items: { name: string; path: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: items.map((it, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: it.name,
    item: `${siteUrl}${it.path}`,
  })),
});

export const faqSchema = (faqs: Faq[]) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
});
