"use client";

// Galeri 3D — gaya 21st.dev "3D Marquee" (Shatlyk1011): grid foto miring isometrik yang bergulir
// berlawanan arah per kolom, dibuat dengan Framer Motion. Klik foto untuk memperbesar.
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useInView } from "framer-motion";
import { X } from "lucide-react";
import { img } from "@/lib/images";
import SectionHeading from "@/components/section-heading";

type Photo = { src: string; alt: string };

const columns: Photo[][] = [
  [img.henna.rings, img.nail.tortoise, img.henna.group],
  [img.nail.floral, img.henna.couple, img.nail.leopard],
  [img.henna.arm, img.nail.glitter, img.henna.hands],
  [img.nail.navy, img.henna.palms, img.nail.gold],
];

export default function Gallery() {
  const [open, setOpen] = useState<Photo | null>(null);
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: "200px" });

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <section id="galeri" className="relative overflow-hidden bg-henna py-24">
      <div className="px-5">
        <SectionHeading eyebrow="Portofolio" title="Karya terbaru kami" dark />
        <p className="mx-auto mt-4 max-w-xl text-center text-cream/75">Arahkan kursor ke foto lalu klik untuk memperbesar.</p>
      </div>

      <div ref={ref} className="relative mx-auto mt-8 h-[400px] overflow-hidden sm:h-[600px]">
        <div className="flex size-full items-center justify-center">
          <div className="size-[1720px] shrink-0 scale-50 sm:scale-75 lg:scale-100">
            <div
              className="grid size-full origin-center grid-cols-4 gap-8"
              style={{ transform: "rotateX(55deg) rotateY(0deg) rotateZ(-45deg)", transformStyle: "preserve-3d" }}
            >
              {columns.map((col, ci) => {
                const dir = ci % 2 === 0 ? 1 : -1;
                const loop = [...col, ...[...col].reverse()];
                return (
                  <motion.div
                    key={ci}
                    animate={{ y: inView ? dir * 140 : 0 }}
                    transition={{ duration: ci % 2 === 0 ? 12 : 17, repeat: inView ? Infinity : 0, repeatType: "reverse", ease: "easeInOut" }}
                    className="flex flex-col gap-8"
                  >
                    {loop.map((p, pi) => {
                      const dup = pi >= col.length;
                      return (
                        <motion.button
                          key={pi}
                          type="button"
                          whileHover={{ y: -14 }}
                          onClick={() => setOpen(p)}
                          tabIndex={dup ? -1 : 0}
                          aria-hidden={dup}
                          aria-label={dup ? undefined : `Perbesar: ${p.alt}`}
                          className="relative aspect-[3/4] w-full shrink-0 cursor-pointer overflow-hidden rounded-3xl shadow-[0_30px_60px_-20px_rgba(0,0,0,0.6)]"
                        >
                          <Image src={p.src} alt={dup ? "" : p.alt} fill sizes="400px" className="object-cover" />
                        </motion.button>
                      );
                    })}
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
        <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-henna to-transparent" />
        <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-henna to-transparent" />
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={open.alt}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(null)}
            className="fixed inset-0 z-[60] flex items-center justify-center bg-henna/90 p-4 backdrop-blur-sm"
            style={{ perspective: 1200 }}
          >
            <motion.div
              initial={{ scale: 0.85, opacity: 0, rotateY: -35 }}
              animate={{ scale: 1, opacity: 1, rotateY: 0 }}
              exit={{ scale: 0.85, opacity: 0, rotateY: 35 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="relative h-[80vh] w-full max-w-3xl"
              onClick={(e) => e.stopPropagation()}
            >
              <Image src={open.src} alt={open.alt} fill sizes="768px" className="rounded-2xl object-contain" />
            </motion.div>
            <button
              autoFocus
              onClick={() => setOpen(null)}
              aria-label="Tutup"
              className="absolute right-4 top-4 flex size-11 cursor-pointer items-center justify-center rounded-full bg-cream text-henna"
            >
              <X size={20} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
