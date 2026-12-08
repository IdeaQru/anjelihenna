"use client";

// Kartu layanan: 21st.dev "Tilt Card" (perspective + spotlight/glare) dengan lapisan translateZ.
import Image from "next/image";
import { motion } from "framer-motion";
import { rise3d, stagger, viewport } from "@/lib/motion";
import { img } from "@/lib/images";
import SectionHeading from "@/components/section-heading";
import { Tilt, TiltLayer } from "@/components/three-d/tilt";

const services = [
  { tag: "Henna", title: "Henna Pengantin", desc: "Motif penuh tangan & kaki, desain eksklusif sesuai busana dan adat.", ...img.henna.arm },
  { tag: "Henna", title: "Henna Pesta & Harian", desc: "Motif simpel hingga sedang untuk acara keluarga, wisuda, atau sekadar gaya.", ...img.henna.hands },
  { tag: "Nail", title: "Nail Art", desc: "Desain custom: minimalis, glitter, chrome, hingga hand-painted.", ...img.nail.navy },
  { tag: "Nail", title: "Nail Extension", desc: "Perpanjangan kuku gel dengan bentuk almond, square, atau coffin.", ...img.nail.gold },
];

export default function Services() {
  return (
    <section id="layanan" className="mx-auto max-w-6xl px-5 py-24">
      <SectionHeading eyebrow="Layanan" title="Yang bisa kami kerjakan" />
      <motion.div variants={stagger(0.12)} initial="hidden" whileInView="show" viewport={viewport} className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {services.map((s) => (
          <Tilt
            key={s.title}
            variants={rise3d}
            wrapperClassName="h-full"
            max={13}
            className="rounded-3xl bg-white p-3 shadow-[0_18px_44px_-24px_rgba(90,42,24,0.55)]"
          >
            <div className="relative h-60 overflow-hidden rounded-2xl">
              <Image src={s.src} alt={s.alt} fill sizes="(min-width:1024px) 25vw, 50vw" className="object-cover" />
            </div>
            <TiltLayer z={85} className="absolute left-6 top-6">
              <span className="rounded-full bg-white/90 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-terracotta shadow-md">{s.tag}</span>
            </TiltLayer>
            <TiltLayer z={55} className="px-3 pb-3 pt-5">
              <h3 className="font-serif text-2xl font-semibold text-henna">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{s.desc}</p>
            </TiltLayer>
          </Tilt>
        ))}
      </motion.div>
    </section>
  );
}
