"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";
import { rise3d, stagger, viewport } from "@/lib/motion";
import SectionHeading from "@/components/section-heading";

const faqs = [
  ["Berapa lama henna bertahan?", "Rata-rata 1–2 minggu tergantung perawatan dan jenis kulit. Kami berikan panduan aftercare agar warna lebih pekat dan awet."],
  ["Apakah henna yang dipakai aman?", "Kami memakai pasta henna alami tanpa pewarna kimia berbahaya. Bila punya alergi kulit, beri tahu kami sebelum pengerjaan."],
  ["Bisa datang ke lokasi (home service)?", "Bisa. Kami melayani home service dan datang ke rumah, hotel, atau lokasi acara. Biaya transport menyesuaikan jarak."],
  ["Berapa lama pengerjaan henna pengantin?", "Sekitar 2–4 jam untuk motif tangan dan kaki penuh, tergantung kerumitan desain."],
  ["Bagaimana cara booking dan DP?", "Hubungi via WhatsApp, pilih desain dan jadwal, lalu bayar DP untuk mengunci slot Anda."],
];

export default function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" className="bg-sand/85 px-5 py-24">
      <div className="mx-auto max-w-3xl">
        <SectionHeading eyebrow="FAQ" title="Pertanyaan umum" />
        <motion.div variants={stagger(0.1)} initial="hidden" whileInView="show" viewport={viewport} className="mt-12 space-y-3">
          {faqs.map(([q, a], i) => {
            const isOpen = open === i;
            return (
              <motion.div key={q} variants={rise3d} className="overflow-hidden rounded-2xl bg-white shadow-[0_10px_28px_-18px_rgba(90,42,24,0.5)]">
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  className="flex min-h-14 w-full cursor-pointer items-center justify-between gap-4 px-6 py-4 text-left font-medium text-henna"
                >
                  {q}
                  <motion.span animate={{ rotate: isOpen ? 45 : 0 }} className="shrink-0 text-terracotta">
                    <Plus size={20} aria-hidden />
                  </motion.span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0, rotateX: -80 }}
                      animate={{ height: "auto", opacity: 1, rotateX: 0 }}
                      exit={{ height: 0, opacity: 0, rotateX: -80 }}
                      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                      style={{ transformPerspective: 800, transformOrigin: "top center" }}
                      className="overflow-hidden"
                    >
                      <p className="px-6 pb-5 leading-relaxed text-muted">{a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
