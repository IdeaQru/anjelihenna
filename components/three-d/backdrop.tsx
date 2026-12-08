"use client";

// Latar 3D seluruh halaman: tiga mandala di kedalaman berbeda yang berputar/miring mengikuti scroll,
// plus progress bar scroll. Seluruh efek mati bila pengguna memilih reduced-motion.
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import Mandala from "./mandala";

export default function Backdrop() {
  const reduce = useReducedMotion();
  const k = reduce ? 0 : 1;
  const { scrollYProgress } = useScroll();
  const bar = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  const y1 = useTransform(scrollYProgress, [0, 1], [0, -380 * k]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, -620 * k]);
  const y3 = useTransform(scrollYProgress, [0, 1], [0, -240 * k]);
  const r1 = useTransform(scrollYProgress, [0, 1], [0, 220 * k]);
  const r2 = useTransform(scrollYProgress, [0, 1], [0, -260 * k]);
  const rx1 = useTransform(scrollYProgress, [0, 1], [50 * k, 10 * k]);
  const rx2 = useTransform(scrollYProgress, [0, 1], [20 * k, 60 * k]);
  const ry = useTransform(scrollYProgress, [0, 1], [-25 * k, 25 * k]);

  return (
    <>
      <motion.div
        aria-hidden
        style={{ scaleX: bar }}
        className="fixed inset-x-0 top-0 z-[70] h-1 origin-left bg-gradient-to-r from-rose via-terracotta to-gold"
      />
      <div aria-hidden className="pointer-events-none fixed inset-0 z-0 overflow-hidden" style={{ perspective: 1200 }}>
        <motion.div style={{ y: y1, rotate: r1, rotateX: rx1, rotateY: ry }} className="absolute -left-40 top-[6%] size-[32rem] text-terracotta opacity-[0.16]">
          <Mandala className="size-full" />
        </motion.div>
        <motion.div style={{ y: y2, rotate: r2, rotateX: rx2, rotateY: ry }} className="absolute -right-48 top-[42%] size-[38rem] text-rose opacity-[0.14]">
          <Mandala className="size-full" />
        </motion.div>
        <motion.div style={{ y: y3, rotate: r1, rotateX: rx1 }} className="absolute -bottom-40 left-[18%] size-[28rem] text-gold opacity-[0.18]">
          <Mandala className="size-full" />
        </motion.div>
      </div>
    </>
  );
}
