"use client";

// Akordeon FAQ. Semua jawaban SELALU ada di DOM (hanya tingginya yang dianimasikan) agar teksnya terindeks mesin pencari.
import { useId, useState } from "react";
import { motion } from "framer-motion";
import { Plus } from "lucide-react";
import { rise3d, stagger, viewport } from "@/lib/motion";
import type { Faq } from "@/lib/faq";

export default function FaqList({ faqs }: { faqs: Faq[] }) {
  const [open, setOpen] = useState<number | null>(0);
  const uid = useId();
  return (
    <motion.div variants={stagger(0.1)} initial="hidden" whileInView="show" viewport={viewport} className="space-y-3">
      {faqs.map((f, i) => {
        const isOpen = open === i;
        return (
          <motion.div key={f.q} variants={rise3d} className="overflow-hidden rounded-2xl bg-white shadow-[0_10px_28px_-18px_rgba(90,42,24,0.5)]">
            <h3>
              <button
                onClick={() => setOpen(isOpen ? null : i)}
                aria-expanded={isOpen}
                aria-controls={`${uid}-${i}`}
                className="flex min-h-14 w-full cursor-pointer items-center justify-between gap-4 px-6 py-4 text-left font-medium text-henna"
              >
                {f.q}
                <motion.span animate={{ rotate: isOpen ? 45 : 0 }} className="shrink-0 text-terracotta">
                  <Plus size={20} aria-hidden />
                </motion.span>
              </button>
            </h3>
            <motion.div
              id={`${uid}-${i}`}
              role="region"
              initial={false}
              animate={{ height: isOpen ? "auto" : 0, opacity: isOpen ? 1 : 0, rotateX: isOpen ? 0 : -80 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              style={{ transformPerspective: 800, transformOrigin: "top center", overflow: "hidden" }}
            >
              <p className="px-6 pb-5 leading-relaxed text-muted">{f.a}</p>
            </motion.div>
          </motion.div>
        );
      })}
    </motion.div>
  );
}
