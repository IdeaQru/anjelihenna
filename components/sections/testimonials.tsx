"use client";

// Testimoni 3D — gaya 21st.dev "Coverflow Carousel" / "Animated Testimonials":
// kartu tersusun melengkung di kedalaman, bisa digeser (swipe), panah keyboard, dan autoplay.
import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import { img } from "@/lib/images";
import SectionHeading from "@/components/section-heading";

// Contoh testimoni — ganti dengan ulasan klien asli
const reviews = [
  { name: "Nadia R.", role: "Pengantin", text: "Henna-nya halus banget dan warnanya pekat sampai seminggu lebih. Datang tepat waktu juga!", photo: img.henna.palms },
  { name: "Sinta A.", role: "Klien Nail Art", text: "Nail art-nya persis seperti referensi yang aku kirim. Rapi dan tahan 4 minggu.", photo: img.nail.glitter },
  { name: "Putri M.", role: "Pengantin", text: "Motifnya disesuaikan dengan kebaya aku. Semua keluarga memuji hasilnya.", photo: img.henna.arm },
  { name: "Dewi L.", role: "Klien Nail Art", text: "Suka banget sama desain leopard-nya, unik dan tidak mudah lepas.", photo: img.nail.leopard },
  { name: "Rani K.", role: "Pengantin", text: "Prosesnya santai, hasilnya mewah. Foto pernikahan jadi makin cantik.", photo: img.henna.couple },
];

export default function Testimonials() {
  const reduce = useReducedMotion();
  const n = reviews.length;
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  const go = useCallback((d: number) => setActive((v) => (v + d + n) % n), [n]);

  useEffect(() => {
    if (reduce || paused) return;
    const t = setInterval(() => go(1), 6000);
    return () => clearInterval(t);
  }, [reduce, paused, go]);

  return (
    <section id="testimoni" className="mx-auto max-w-5xl px-5 py-24">
      <SectionHeading eyebrow="Testimoni" title="Kata mereka" />

      <motion.div
        role="region"
        aria-roledescription="carousel"
        aria-label="Testimoni klien"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") go(1);
          if (e.key === "ArrowLeft") go(-1);
        }}
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onFocus={() => setPaused(true)}
        onBlur={() => setPaused(false)}
        onPanEnd={(_, info) => {
          if (info.offset.x < -50) go(1);
          else if (info.offset.x > 50) go(-1);
        }}
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.7 }}
        style={{ perspective: 1400 }}
        className="relative mx-auto mt-12 h-[28rem] touch-pan-y overflow-x-clip"
      >
        {reviews.map((r, i) => {
          let o = i - active;
          if (o > n / 2) o -= n;
          if (o < -n / 2) o += n;
          const a = Math.abs(o);
          return (
            <motion.div
              key={r.name}
              aria-hidden={o !== 0}
              onClick={() => o !== 0 && setActive(i)}
              animate={{
                x: `${o * 62}%`,
                z: -a * 170,
                rotateY: -o * 36,
                scale: o === 0 ? 1 : 0.9,
                opacity: a > 2 ? 0 : 1 - a * 0.28,
              }}
              transition={{ type: "spring", stiffness: 120, damping: 20 }}
              style={{ zIndex: 10 - a, pointerEvents: a > 2 ? "none" : "auto" }}
              className={`absolute left-1/2 top-4 flex h-[25rem] w-[17rem] -translate-x-1/2 flex-col rounded-3xl bg-white p-5 shadow-[0_30px_60px_-26px_rgba(90,42,24,0.65)] sm:w-[22rem] ${
                o !== 0 ? "cursor-pointer" : ""
              }`}
            >
              <div className="relative h-36 w-full shrink-0 overflow-hidden rounded-2xl">
                <Image src={r.photo.src} alt={r.photo.alt} fill sizes="352px" className="object-cover" />
              </div>
              <span role="img" className="mt-4 flex text-gold" aria-label="5 dari 5 bintang">
                {Array.from({ length: 5 }).map((_, k) => (
                  <Star key={k} size={16} fill="currentColor" aria-hidden />
                ))}
              </span>
              <blockquote className="mt-3 flex-1 font-serif text-xl italic leading-snug text-henna">“{r.text}”</blockquote>
              <p className="mt-3 text-sm text-muted">
                <strong className="text-henna">{r.name}</strong> · {r.role}
              </p>
            </motion.div>
          );
        })}
      </motion.div>

      <p className="sr-only" aria-live="polite">
        Testimoni {active + 1} dari {n}: {reviews[active].text} — {reviews[active].name}
      </p>

      <div className="mt-6 flex items-center justify-center gap-2">
        <button onClick={() => go(-1)} aria-label="Testimoni sebelumnya" className="flex size-12 cursor-pointer items-center justify-center rounded-full bg-white text-henna shadow-md transition-colors hover:bg-sand">
          <ChevronLeft size={20} />
        </button>
        <div className="flex">
          {reviews.map((r, k) => (
            <button key={r.name} onClick={() => setActive(k)} aria-label={`Testimoni ${k + 1}`} aria-current={k === active} className="flex size-11 cursor-pointer items-center justify-center">
              <motion.span animate={{ width: k === active ? 28 : 10, backgroundColor: k === active ? "#b4532a" : "#d9c5b4" }} className="block h-2.5 rounded-full" />
            </button>
          ))}
        </div>
        <button onClick={() => go(1)} aria-label="Testimoni berikutnya" className="flex size-12 cursor-pointer items-center justify-center rounded-full bg-white text-henna shadow-md transition-colors hover:bg-sand">
          <ChevronRight size={20} />
        </button>
      </div>
    </section>
  );
}
