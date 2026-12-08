"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import { site, waLink } from "@/lib/config";

const links = [
  ["Layanan", "/#layanan"],
  ["Galeri", "/#galeri"],
  ["Harga", "/#harga"],
  ["Testimoni", "/#testimoni"],
  ["FAQ", "/#faq"],
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  return (
    <motion.header
      initial={{ y: -90, opacity: 0, rotateX: -50 }}
      animate={{ y: 0, opacity: 1, rotateX: 0 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      style={{ transformPerspective: 800 }}
      className="fixed inset-x-4 top-4 z-50"
    >
      <nav
        className={`mx-auto flex h-14 max-w-5xl items-center justify-between rounded-full border px-5 backdrop-blur-md transition-all duration-300 ${
          scrolled
            ? "border-henna/10 bg-cream/90 shadow-[0_14px_34px_-14px_rgba(90,42,24,0.45)]"
            : "border-white/60 bg-cream/70"
        }`}
      >
        <Link href="/" aria-label="Anjeli Henna — beranda" className="cursor-pointer font-serif text-2xl font-semibold tracking-wide text-henna">
          {site.name}
        </Link>
        <ul className="hidden items-center gap-8 md:flex">
          {links.map(([label, href]) => (
            <li key={href}>
              <a href={href} className="cursor-pointer text-sm font-medium text-henna/80 transition-colors hover:text-terracotta">
                {label}
              </a>
            </li>
          ))}
        </ul>
        <motion.a
          href={waLink()}
          target="_blank"
          rel="noopener noreferrer"
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.97 }}
          className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full bg-henna px-5 text-sm font-medium text-cream"
        >
          <MessageCircle size={16} aria-hidden /> <span className="hidden sm:inline">Pesan via</span> WhatsApp
        </motion.a>
      </nav>
    </motion.header>
  );
}
