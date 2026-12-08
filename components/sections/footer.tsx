"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { services } from "@/lib/services";
import { letter3d, stagger } from "@/lib/motion";
import { site } from "@/lib/config";
import Mandala from "@/components/three-d/mandala";

export default function Footer() {
  const words = site.name.split(" ");
  return (
    <footer className="relative overflow-hidden bg-henna px-5 py-20 text-center text-cream">
      <motion.div
        aria-hidden
        initial={{ opacity: 0, rotate: -120, scale: 0.7 }}
        whileInView={{ opacity: 1, rotate: 0, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.8, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none absolute left-1/2 top-1/2 size-[34rem] -translate-x-1/2 -translate-y-1/2 text-cream/10"
      >
        <Mandala className="size-full" />
      </motion.div>

      <motion.h2
        aria-label={site.name}
        variants={stagger(0.04)}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="relative font-serif text-5xl font-semibold sm:text-8xl"
      >
        {words.map((w, wi) => (
          <span key={wi} aria-hidden className="mr-[0.25em] inline-block whitespace-nowrap">
            {w.split("").map((c, ci) => (
              <motion.span key={ci} variants={letter3d} className="inline-block" style={{ transformOrigin: "50% 100%" }}>
                {c}
              </motion.span>
            ))}
          </span>
        ))}
      </motion.h2>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.5 }}
        className="relative"
      >
        <nav aria-label="Layanan" className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-1">
          {services.map((s) => (
            <Link key={s.slug} href={`/layanan/${s.slug}`} className="flex min-h-11 cursor-pointer items-center text-sm text-cream/90 underline-offset-4 hover:underline">
              {s.name} Madiun
            </Link>
          ))}
        </nav>
        <p className="mt-4 text-sm text-cream/80">{site.tagline} · Henna art sejak {site.since}</p>
        <p className="mx-auto mt-2 max-w-md text-sm text-cream/80">{site.address}</p>
        <p className="mt-2 text-sm text-cream/80">{site.hours}</p>
        <p className="mt-8 text-xs text-cream/70">© 2026 {site.name}. Semua hak dilindungi.</p>
      </motion.div>
    </footer>
  );
}
