"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { MapPin } from "lucide-react";
import { rise3d, stagger, viewport } from "@/lib/motion";
import { mapsLink, site } from "@/lib/config";
import { services } from "@/lib/services";
import SectionHeading from "@/components/section-heading";

export default function About() {
  return (
    <section id="tentang" className="mx-auto max-w-4xl px-5 py-24">
      <SectionHeading eyebrow="Tentang Kami" title="Henna & nail art di Madiun sejak 2017" />
      <motion.div variants={stagger(0.14)} initial="hidden" whileInView="show" viewport={viewport} className="mt-10 space-y-5 text-lg leading-relaxed text-muted">
        <motion.p variants={rise3d}>
          <strong className="font-semibold text-henna">{site.name}</strong> adalah studio henna dan nail art di Kecamatan Jiwan, Kabupaten Madiun. Kami menekuni henna art sejak {site.since} dan melayani henna pengantin, henna pesta dan harian, nail art, serta nail extension.
        </motion.p>
        <motion.p variants={rise3d}>
          Setiap desain dikerjakan sesuai cerita dan selera Anda. Pilih layanan di bawah untuk melihat detailnya:{" "}
          {services.map((s, i) => (
            <span key={s.slug}>
              <Link href={`/layanan/${s.slug}`} className="cursor-pointer font-medium text-terracotta underline-offset-4 hover:underline">
                {s.name} Madiun
              </Link>
              {i < services.length - 1 ? ", " : "."}
            </span>
          ))}
        </motion.p>
        <motion.address variants={rise3d} className="flex items-start gap-3 not-italic">
          <MapPin className="mt-1 shrink-0 text-terracotta" size={20} aria-hidden />
          <span>
            {site.address}{" "}
            <a href={mapsLink} target="_blank" rel="noopener noreferrer" className="cursor-pointer font-medium text-terracotta underline-offset-4 hover:underline">
              Lihat di Google Maps
            </a>
          </span>
        </motion.address>
      </motion.div>
    </section>
  );
}
