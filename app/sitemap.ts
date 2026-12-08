import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/config";
import { services } from "@/lib/services";
import { img } from "@/lib/images";

const abs = (p: string) => `${siteUrl}${p}`;
const allPhotos = [...Object.values(img.henna), ...Object.values(img.nail)].map((p) => abs(p.src));

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return [
    { url: siteUrl, lastModified, changeFrequency: "weekly", priority: 1, images: allPhotos },
    ...services.map((s) => ({
      url: abs(`/layanan/${s.slug}`),
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.8,
      images: [abs(s.cover.src), ...s.gallery.map((g) => abs(g.src))],
    })),
  ];
}
