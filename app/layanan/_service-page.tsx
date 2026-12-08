// Pembantu bersama untuk halaman layanan (folder berawalan "_" tidak menjadi rute).
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import JsonLd from "@/components/seo/json-ld";
import ServiceView from "@/components/service-view";
import { siteUrl, site } from "@/lib/config";
import { getService } from "@/lib/services";
import { breadcrumbSchema, faqSchema, serviceSchema } from "@/lib/schema";

export function serviceMetadata(slug: string): Metadata {
  const s = getService(slug);
  if (!s) return {};
  const url = `${siteUrl}/layanan/${s.slug}`;
  return {
    // absolute: judul sudah memuat kata kunci + lokasi, dijaga ≤ 60 karakter agar tidak terpotong di hasil pencarian
    title: { absolute: s.metaTitle },
    description: s.metaDescription,
    alternates: { canonical: `/layanan/${s.slug}` },
    openGraph: {
      type: "website",
      locale: "id_ID",
      url,
      siteName: `${site.name} Madiun`,
      title: s.metaTitle,
      description: s.metaDescription,
      images: [{ url: s.cover.src, alt: s.cover.alt }],
    },
    twitter: { card: "summary_large_image", title: s.metaTitle, description: s.metaDescription, images: [s.cover.src] },
  };
}

export function ServicePage({ slug }: { slug: string }) {
  const s = getService(slug);
  if (!s) notFound();
  return (
    <>
      <JsonLd
        data={[
          serviceSchema(s),
          breadcrumbSchema([
            { name: "Beranda", path: "/" },
            { name: "Layanan", path: "/#layanan" },
            { name: s.name, path: `/layanan/${s.slug}` },
          ]),
          faqSchema(s.faqs),
        ]}
      />
      <ServiceView service={s} />
    </>
  );
}
