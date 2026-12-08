"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import { MessageCircle, Palette, CalendarCheck, Sparkles } from "lucide-react";
import { stagger, swing3d, viewport } from "@/lib/motion";
import { img } from "@/lib/images";
import SectionHeading from "@/components/section-heading";

const steps = [
  { icon: MessageCircle, title: "Chat WhatsApp", desc: "Ceritakan acara, tanggal, dan referensi motif yang Anda suka." },
  { icon: Palette, title: "Pilih Desain", desc: "Kami bantu menyesuaikan motif dengan busana dan karakter Anda." },
  { icon: CalendarCheck, title: "Atur Jadwal", desc: "Konfirmasi tanggal, lokasi, dan DP untuk mengunci slot." },
  { icon: Sparkles, title: "Hari-H Cantik", desc: "Kami datang tepat waktu dan mengerjakan dengan rapi." },
];

export default function Process() {
  const reduce = useReducedMotion();
  const k = reduce ? 0 : 1;
  const sectionRef = useRef<HTMLElement>(null);
  const listRef = useRef<HTMLOListElement>(null);

  // Foto berputar di sumbu Y/X mengikuti scroll
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start end", "end start"] });
  const ry = useTransform(scrollYProgress, [0, 1], [-28 * k, 28 * k]);
  const rx = useTransform(scrollYProgress, [0, 0.5, 1], [12 * k, 0, -12 * k]);

  // Garis timeline terisi saat scroll
  const { scrollYProgress: lineP } = useScroll({ target: listRef, offset: ["start 80%", "end 60%"] });
  const line = useSpring(lineP, { stiffness: 120, damping: 28 });

  return (
    <section ref={sectionRef} className="relative bg-sand/85 px-5 py-24">
      <div className="mx-auto grid max-w-6xl items-center gap-14 lg:grid-cols-2">
        <div style={{ perspective: 1100 }} className="mx-auto w-full max-w-md">
          <motion.div style={{ rotateY: ry, rotateX: rx, transformStyle: "preserve-3d" }} className="relative aspect-[4/5] w-full">
            <div className="absolute inset-0 overflow-hidden rounded-[2rem] shadow-[0_30px_70px_-30px_rgba(90,42,24,0.75)]">
              <Image src={img.henna.couple.src} alt={img.henna.couple.alt} fill sizes="(min-width:1024px) 450px, 90vw" className="object-cover" />
            </div>
            <div style={{ transform: "translateZ(70px)" }} className="absolute -right-3 bottom-8 rounded-2xl bg-white/95 px-5 py-4 shadow-[0_20px_40px_-16px_rgba(90,42,24,0.6)]">
              <p className="font-serif text-3xl font-semibold text-terracotta">2017</p>
              <p className="text-sm text-muted">melayani henna di Madiun</p>
            </div>
            <div style={{ transform: "translateZ(40px)" }} className="absolute -left-3 top-8 rounded-full bg-henna px-4 py-2 text-sm font-medium text-cream shadow-lg">
              Konsultasi gratis
            </div>
          </motion.div>
        </div>

        <div>
          <SectionHeading eyebrow="Proses Pemesanan" title="Mudah dalam 4 langkah" align="left" />
          <motion.ol ref={listRef} variants={stagger(0.18)} initial="hidden" whileInView="show" viewport={viewport} className="relative mt-10 space-y-8 pl-8">
            <span aria-hidden className="absolute left-0 top-0 h-full w-0.5 bg-terracotta/20" />
            <motion.span aria-hidden style={{ scaleY: line }} className="absolute left-0 top-0 h-full w-0.5 origin-top bg-terracotta" />
            {steps.map((s, i) => (
              <motion.li key={s.title} variants={swing3d} style={{ transformOrigin: "left center" }} className="relative">
                <span className="absolute -left-[3.375rem] flex size-11 items-center justify-center rounded-full bg-terracotta text-white shadow-[0_8px_18px_-6px_rgba(180,83,42,0.8)]">
                  <s.icon size={18} aria-hidden />
                </span>
                <h3 className="font-serif text-2xl font-semibold text-henna">
                  {i + 1}. {s.title}
                </h3>
                <p className="mt-1 text-muted">{s.desc}</p>
              </motion.li>
            ))}
          </motion.ol>
        </div>
      </div>
    </section>
  );
}
