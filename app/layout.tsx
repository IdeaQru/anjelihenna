import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Jost } from "next/font/google";
import "./globals.css";
import Providers from "@/components/providers";
import JsonLd from "@/components/seo/json-ld";
import { siteUrl } from "@/lib/config";
import { siteGraph } from "@/lib/schema";

const jost = Jost({ variable: "--font-jost", subsets: ["latin"] });
const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Anjeli Henna Madiun — Henna Pengantin & Nail Art",
    template: "%s | Anjeli Henna Madiun",
  },
  description:
    "Jasa henna pengantin, henna pesta, nail art, dan nail extension di Madiun. Henna art sejak 2017, motif elegan dan hasil rapi. Booking via WhatsApp.",
  applicationName: "Anjeli Henna",
  keywords: [
    "henna madiun",
    "henna pengantin madiun",
    "nail art madiun",
    "nail extension madiun",
    "jasa henna madiun",
    "henna art madiun",
    "mehndi madiun",
  ],
  authors: [{ name: "Anjeli Henna", url: siteUrl }],
  creator: "Anjeli Henna",
  publisher: "Anjeli Henna",
  category: "beauty",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "id_ID",
    url: siteUrl,
    siteName: "Anjeli Henna Madiun",
    title: "Anjeli Henna Madiun — Henna Pengantin & Nail Art",
    description: "Henna dan nail art elegan untuk hari spesial Anda di Madiun. Henna art sejak 2017.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Anjeli Henna Madiun — Henna Pengantin & Nail Art",
    description: "Henna dan nail art elegan untuk hari spesial Anda di Madiun.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
  },
  // Isi env GOOGLE_SITE_VERIFICATION / BING_SITE_VERIFICATION di Vercel (kode dari Search Console / Bing Webmaster)
  verification: {
    google: process.env.GOOGLE_SITE_VERIFICATION,
    other: process.env.BING_SITE_VERIFICATION ? { "msvalidate.01": process.env.BING_SITE_VERIFICATION } : undefined,
  },
  other: {
    "geo.region": "ID-JI",
    "geo.placename": "Madiun",
  },
};

export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#5a2a18" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" className={`${jost.variable} ${cormorant.variable} antialiased`}>
      <body className="min-h-screen">
        <JsonLd data={siteGraph} />
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
