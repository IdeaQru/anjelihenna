import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Jost } from "next/font/google";
import "./globals.css";
import Providers from "@/components/providers";

const jost = Jost({ variable: "--font-jost", subsets: ["latin"] });
const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title: "Anjeli Henna Madiun — Henna Pengantin & Nail Art",
  description:
    "Jasa henna pengantin, henna pesta, nail art, dan nail extension di Madiun. Henna art sejak 2017, motif elegan dan hasil rapi.",
  openGraph: {
    title: "Anjeli Henna Madiun — Henna Pengantin & Nail Art",
    description: "Henna dan nail art elegan untuk hari spesial Anda di Madiun.",
    type: "website",
    locale: "id_ID",
  },
};

export const viewport: Viewport = { width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" className={`${jost.variable} ${cormorant.variable} antialiased`}>
      <body className="min-h-screen">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
