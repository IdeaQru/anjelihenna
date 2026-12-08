"use client";

// Kartu layanan: 21st.dev "Tilt Card" (perspective + spotlight/glare) dengan lapisan translateZ.
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { rise3d, stagger, viewport } from "@/lib/motion";
import { services } from "@/lib/services";
import SectionHeading from "@/components/section-heading";
import { Tilt, TiltLayer } from "@/components/three-d/tilt";

export default function Services() {
  return (
    <section id="layanan" className="mx-auto max-w-6xl px-5 py-24">
      <SectionHeading eyebrow="Layanan" title="Yang bisa kami kerjakan" />
      <motion.div variants={stagger(0.12)} initial="hidden" whileInView="show" viewport={viewport} className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {services.map((s) => (
          <Link key={s.slug} href={`/layanan/${s.slug}`} className="block h-full cursor-pointer rounded-3xl">
          <Tilt
            variants={rise3d}
            wrapperClassName="h-full"
            max={13}
            className="rounded-3xl bg-white p-3 shadow-[0_18px_44px_-24px_rgba(90,42,24,0.55)]"
          >
            <div className="relative h-60 overflow-hidden rounded-2xl">
              <Image src={s.cover.src} alt={s.cover.alt} fill sizes="(min-width:1024px) 25vw, 50vw" className="object-cover" />
            </div>
            <TiltLayer z={85} className="absolute left-6 top-6">
              <span className="rounded-full bg-white/90 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-terracotta shadow-md">{s.tag}</span>
            </TiltLayer>
            <TiltLayer z={55} className="px-3 pb-3 pt-5">
              <h3 className="font-serif text-2xl font-semibold text-henna">{s.name}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{s.short}</p>
              <p className="mt-3 text-sm font-medium text-terracotta">Selengkapnya →</p>
            </TiltLayer>
          </Tilt>
          </Link>
        ))}
      </motion.div>
    </section>
  );
}
