"use client";

// Hero 3D — dasar layout: 21st.dev "Centered Hero with Image Fan" (felipemenezes098/hero-10),
// ditambah panggung 3D: kolase foto berada di kedalaman berbeda, mengikuti kursor & scroll.
import { useRef } from "react";
import Image from "next/image";
import { motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import { ArrowRight, Sparkles, Star } from "lucide-react";
import { fadeUp, stagger } from "@/lib/motion";
import { img } from "@/lib/images";
import { waLink } from "@/lib/config";
import Mandala from "@/components/three-d/mandala";

const fan = [
  { ...img.nail.floral, x: "-70%", y: 44, z: -40, ry: 30, r: -7 },
  { ...img.henna.palms, x: "0%", y: 0, z: 110, ry: 0, r: 0 },
  { ...img.henna.hands, x: "70%", y: 44, z: -40, ry: -30, r: 7 },
];

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const k = reduce ? 0 : 1;
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 90, damping: 18 });
  const sy = useSpring(my, { stiffness: 90, damping: 18 });

  const onMove = (e: React.PointerEvent<HTMLElement>) => {
    if (reduce || e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };
  const reset = () => {
    mx.set(0);
    my.set(0);
  };

  const stageRY = useTransform(sx, [-0.5, 0.5], [-16 * k, 16 * k]);
  const stageRX = useTransform([sy, scrollYProgress], ([y, s]: number[]) => (-y * 12 + s * 38) * k);
  const stageY = useTransform(scrollYProgress, [0, 1], [0, -80 * k]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, -70 * k]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.7], [1, reduce ? 1 : 0]);
  const ringRotate = useTransform(scrollYProgress, [0, 1], [0, 160 * k]);
  const chipAX = useTransform(sx, [-0.5, 0.5], [-34 * k, 34 * k]);
  const chipAY = useTransform(sy, [-0.5, 0.5], [-20 * k, 20 * k]);
  const chipBX = useTransform(sx, [-0.5, 0.5], [40 * k, -40 * k]);
  const chipBY = useTransform(sy, [-0.5, 0.5], [24 * k, -24 * k]);

  return (
    <section ref={ref} onPointerMove={onMove} onPointerLeave={reset} className="relative overflow-hidden px-5 pb-28 pt-36">
      <div aria-hidden className="pointer-events-none absolute -top-24 left-1/2 h-80 w-[40rem] -translate-x-1/2 rounded-full bg-rose/15 blur-3xl" />

      <motion.div style={{ y: textY, opacity: textOpacity }} className="relative z-10">
        <motion.div variants={stagger(0.14)} initial="hidden" animate="show" className="mx-auto flex max-w-3xl flex-col items-center text-center">
          <motion.span variants={fadeUp} className="mb-5 rounded-full border border-gold/50 bg-white/70 px-4 py-1.5 text-xs font-medium uppercase tracking-[0.2em] text-gold">
            Henna & Nail Art Madiun
          </motion.span>
          <motion.h1 variants={fadeUp} className="font-serif text-5xl font-semibold leading-[1.05] text-henna sm:text-6xl md:text-7xl">
            Seni di ujung jari, <em className="font-medium text-terracotta">cerita di setiap motif</em>
          </motion.h1>
          <motion.p variants={fadeUp} className="mt-6 max-w-xl text-lg leading-relaxed text-muted">
            Jasa henna pengantin, henna pesta, nail art, dan nail extension di Madiun — dirancang khusus untuk hari spesial Anda, rapi dan penuh makna.
          </motion.p>
          <motion.div variants={fadeUp} className="mt-9 flex flex-col gap-3 sm:flex-row">
            <motion.a
              href={waLink()}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex min-h-12 cursor-pointer items-center justify-center gap-2 rounded-full bg-terracotta px-8 font-medium text-white shadow-[0_10px_30px_-10px_rgba(180,83,42,0.7)]"
            >
              Booking Sekarang <ArrowRight size={18} aria-hidden />
            </motion.a>
            <motion.a
              href="#galeri"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex min-h-12 cursor-pointer items-center justify-center rounded-full border border-henna/30 bg-white/70 px-8 font-medium text-henna"
            >
              Lihat Galeri
            </motion.a>
          </motion.div>
          <motion.div variants={fadeUp} className="mt-8 flex items-center gap-3 text-sm text-muted">
            <span className="flex text-gold" aria-hidden>
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} size={16} fill="currentColor" />
              ))}
            </span>
            <span>Henna art sejak 2017 · Madiun</span>
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Panggung 3D */}
      <motion.div style={{ y: stageY, perspective: 1400 }} className="relative mx-auto mt-16 h-[19rem] max-w-3xl sm:h-[26rem]">
        <motion.div aria-hidden style={{ rotate: ringRotate }} className="absolute left-1/2 top-1/2 size-[26rem] -translate-x-1/2 -translate-y-1/2 text-terracotta opacity-25 sm:size-[36rem]">
          <Mandala className="size-full" />
        </motion.div>

        <motion.div style={{ rotateY: stageRY, rotateX: stageRX, transformStyle: "preserve-3d" }} className="absolute inset-0">
          {fan.map((f, i) => (
            <motion.div
              key={f.src}
              initial={{ opacity: 0, y: 140, rotateX: 50, x: f.x, z: f.z - 120, rotateY: 0 }}
              animate={{ opacity: 1, y: f.y, rotateX: 0, x: f.x, z: f.z, rotateY: f.ry, rotate: f.r }}
              transition={{ duration: 1, delay: 0.6 + i * 0.14, ease: [0.22, 1, 0.36, 1] }}
              className="absolute left-1/2 top-2 h-[16rem] w-44 -translate-x-1/2 overflow-hidden rounded-2xl border-4 border-white shadow-[0_30px_60px_-24px_rgba(90,42,24,0.65)] sm:h-[23rem] sm:w-64"
            >
              <Image src={f.src} alt={f.alt} fill priority sizes="256px" className="object-cover" />
            </motion.div>
          ))}
        </motion.div>

        {/* Chip melayang di kedalaman terdekat */}
        <motion.div
          style={{ x: chipAX, y: chipAY }}
          initial={{ opacity: 0, scale: 0.6 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1.4, duration: 0.6 }}
          className="absolute left-0 top-10 z-10 flex items-center gap-2 rounded-full bg-white/90 px-4 py-2.5 text-sm font-medium text-henna shadow-[0_14px_30px_-12px_rgba(90,42,24,0.5)] sm:left-4"
        >
          <Sparkles size={16} className="text-terracotta" aria-hidden /> Henna Pengantin
        </motion.div>
        <motion.div
          style={{ x: chipBX, y: chipBY }}
          initial={{ opacity: 0, scale: 0.6 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1.55, duration: 0.6 }}
          className="absolute bottom-6 right-0 z-10 flex items-center gap-2 rounded-full bg-white/90 px-4 py-2.5 text-sm font-medium text-henna shadow-[0_14px_30px_-12px_rgba(90,42,24,0.5)] sm:right-4"
        >
          <Sparkles size={16} className="text-rose" aria-hidden /> Nail Art Custom
        </motion.div>
      </motion.div>
    </section>
  );
}
