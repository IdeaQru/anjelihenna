"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { rise3d, stagger, viewport } from "@/lib/motion";
import { waLink } from "@/lib/config";
import SectionHeading from "@/components/section-heading";
import { Tilt, TiltLayer } from "@/components/three-d/tilt";

// Harga mulai dari ±Rp 300rb (Henna Harian & Nail Art). Harga Henna Pengantin masih contoh — sesuaikan.
const plans = [
  { name: "Henna Harian", price: "Rp 300rb", note: "mulai dari", popular: false, features: ["Motif simpel–sedang", "Satu tangan / kaki", "Pasta henna alami", "Durasi ±30 menit"] },
  { name: "Henna Pengantin", price: "Rp 750rb", note: "mulai dari", popular: true, features: ["Tangan & kaki full motif", "Konsultasi desain", "Home service area kota", "Tahan 1–2 minggu", "Bonus perawatan aftercare"] },
  { name: "Nail Art Custom", price: "Rp 300rb", note: "mulai dari", popular: false, features: ["Gel polish tahan 3–4 minggu", "Desain custom 10 jari", "Nail art hand-painted", "Konsultasi warna"] },
];

export default function Pricing() {
  return (
    <section id="harga" className="mx-auto max-w-6xl px-5 py-24">
      <SectionHeading eyebrow="Paket & Harga" title="Pilih paket yang pas" />
      <motion.div variants={stagger(0.14)} initial="hidden" whileInView="show" viewport={viewport} className="mt-14 grid items-stretch gap-6 md:grid-cols-3">
        {plans.map((p) => (
          <Tilt
            key={p.name}
            variants={rise3d}
            wrapperClassName="h-full pt-4"
            max={9}
            lift={p.popular ? 1.04 : 1.02}
            className={`flex flex-col rounded-3xl p-8 ${
              p.popular
                ? "bg-henna text-cream shadow-[0_30px_70px_-26px_rgba(90,42,24,0.85)] md:-translate-y-3"
                : "bg-white text-henna shadow-[0_18px_44px_-24px_rgba(90,42,24,0.55)]"
            }`}
          >
            {p.popular && (
              <TiltLayer z={90} className="absolute -top-3 left-1/2 -translate-x-1/2">
                <span className="whitespace-nowrap rounded-full bg-gold px-4 py-1 text-xs font-semibold uppercase tracking-wider text-white shadow-lg">Paling Populer</span>
              </TiltLayer>
            )}
            <TiltLayer z={25}>
              <h3 className="font-serif text-2xl font-semibold">{p.name}</h3>
              <p className={`mt-4 text-sm ${p.popular ? "text-cream/75" : "text-muted"}`}>{p.note}</p>
            </TiltLayer>
            <TiltLayer z={70}>
              <p className="font-serif text-5xl font-semibold">{p.price}</p>
            </TiltLayer>
            <TiltLayer z={30} className="flex-1">
              <ul className="mt-6 space-y-3 text-sm">
                {p.features.map((f) => (
                  <li key={f} className="flex items-start gap-2">
                    <Check size={16} className={`mt-0.5 shrink-0 ${p.popular ? "text-[#e6bf72]" : "text-terracotta"}`} aria-hidden /> {f}
                  </li>
                ))}
              </ul>
            </TiltLayer>
            <TiltLayer z={55} className="mt-8">
              <motion.a
                href={waLink(`Halo, saya tertarik paket ${p.name}.`)}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className={`inline-flex min-h-12 w-full cursor-pointer items-center justify-center rounded-full font-medium ${
                  p.popular ? "bg-terracotta text-white" : "bg-henna text-cream"
                }`}
              >
                Pilih Paket
              </motion.a>
            </TiltLayer>
          </Tilt>
        ))}
      </motion.div>
    </section>
  );
}
