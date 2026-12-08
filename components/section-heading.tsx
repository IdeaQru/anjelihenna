"use client";

import { motion } from "framer-motion";
import { rise3d, stagger, viewport } from "@/lib/motion";

export default function SectionHeading({
  eyebrow,
  title,
  dark = false,
  align = "center",
}: {
  eyebrow: string;
  title: string;
  dark?: boolean;
  align?: "center" | "left";
}) {
  return (
    <motion.div
      variants={stagger(0.12)}
      initial="hidden"
      whileInView="show"
      viewport={viewport}
      className={align === "center" ? "text-center" : "text-left"}
    >
      <motion.p variants={rise3d} className={`text-xs font-medium uppercase tracking-[0.2em] ${dark ? "text-[#e6bf72]" : "text-gold"}`}>
        {eyebrow}
      </motion.p>
      <motion.h2 variants={rise3d} className={`mt-3 font-serif text-4xl font-semibold sm:text-5xl ${dark ? "text-cream" : "text-henna"}`}>
        {title}
      </motion.h2>
    </motion.div>
  );
}
