"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Clock, AtSign, ExternalLink, MapPin, MessageCircle, Sparkles } from "lucide-react";
import { rise3d, swing3d, stagger, viewport } from "@/lib/motion";
import { img } from "@/lib/images";
import { mapsLink, site, waLink } from "@/lib/config";
import SectionHeading from "@/components/section-heading";
import { Tilt, TiltLayer } from "@/components/three-d/tilt";

const field =
  "min-h-12 w-full rounded-xl border border-henna/20 bg-white px-4 text-base text-henna placeholder:text-muted/70 focus:border-terracotta";

export default function Contact() {
  const [sending, setSending] = useState(false);

  // Form mengirim ke WhatsApp (tanpa backend)
  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSending(true);
    const d = new FormData(e.currentTarget);
    const msg = `Halo Anjeli Henna, saya ${d.get("nama")}. Layanan: ${d.get("layanan")}. Tanggal: ${d.get("tanggal") || "-"}. Catatan: ${d.get("catatan") || "-"}`;
    window.open(waLink(msg), "_blank", "noopener,noreferrer");
    setSending(false);
  };

  return (
    <section id="kontak" className="mx-auto max-w-6xl px-5 py-24">
      <div className="grid gap-12 lg:grid-cols-2">
        <div>
          <SectionHeading eyebrow="Kontak & Booking" title="Yuk, wujudkan desain impianmu" align="left" />
          <motion.ul variants={stagger(0.12)} initial="hidden" whileInView="show" viewport={viewport} className="mt-8 space-y-4 text-muted">
            <motion.li variants={swing3d} className="flex items-start gap-3">
              <MapPin className="mt-0.5 shrink-0 text-terracotta" size={20} aria-hidden />
              <span>
                {site.address}
                <a href={mapsLink} target="_blank" rel="noopener noreferrer" className="mt-1 flex min-h-11 cursor-pointer items-center gap-1.5 text-sm font-medium text-terracotta underline-offset-4 hover:underline">
                  Buka di Google Maps <ExternalLink size={14} aria-hidden />
                </a>
              </span>
            </motion.li>
            <motion.li variants={swing3d} className="flex items-center gap-3"><Clock className="shrink-0 text-terracotta" size={20} aria-hidden /> {site.hours}</motion.li>
            <motion.li variants={swing3d} className="flex items-center gap-3"><MessageCircle className="shrink-0 text-terracotta" size={20} aria-hidden /> WhatsApp <a href={waLink()} target="_blank" rel="noopener noreferrer" className="cursor-pointer font-medium text-henna underline-offset-4 hover:underline">{site.whatsappDisplay}</a></motion.li>
            <motion.li variants={swing3d} className="flex items-center gap-3"><AtSign className="shrink-0 text-terracotta" size={20} aria-hidden /> Instagram <a href={site.instagramUrl} target="_blank" rel="noopener noreferrer" className="cursor-pointer font-medium text-henna underline-offset-4 hover:underline">{site.instagram}</a></motion.li>
          </motion.ul>

          <motion.div variants={stagger()} initial="hidden" whileInView="show" viewport={viewport} className="mt-8 hidden lg:block">
            <Tilt variants={rise3d} max={10} wrapperClassName="h-56" className="rounded-3xl shadow-[0_24px_50px_-26px_rgba(90,42,24,0.7)]">
              <div className="relative h-full overflow-hidden rounded-3xl">
                <Image src={img.nail.tortoise.src} alt={img.nail.tortoise.alt} fill sizes="560px" className="object-cover" />
              </div>
              <TiltLayer z={70} className="absolute bottom-4 left-4">
                <span className="inline-flex items-center gap-2 rounded-full bg-white/95 px-4 py-2 text-sm font-medium text-henna shadow-lg">
                  <Sparkles size={16} className="text-terracotta" aria-hidden /> Slot terbatas tiap minggu
                </span>
              </TiltLayer>
            </Tilt>
          </motion.div>
        </div>

        <motion.form
          onSubmit={onSubmit}
          variants={rise3d}
          initial="hidden"
          whileInView="show"
          viewport={viewport}
          className="space-y-4 rounded-3xl bg-white p-8 shadow-[0_24px_54px_-28px_rgba(90,42,24,0.6)]"
        >
          <div>
            <label htmlFor="nama" className="mb-1.5 block text-sm font-medium text-henna">Nama</label>
            <input id="nama" name="nama" required placeholder="Nama lengkap" className={field} />
          </div>
          <div>
            <label htmlFor="layanan" className="mb-1.5 block text-sm font-medium text-henna">Layanan</label>
            <select id="layanan" name="layanan" className={field}>
              <option>Henna Pengantin</option>
              <option>Henna Pesta & Harian</option>
              <option>Nail Art</option>
              <option>Nail Extension</option>
            </select>
          </div>
          <div>
            <label htmlFor="tanggal" className="mb-1.5 block text-sm font-medium text-henna">Tanggal acara</label>
            <input id="tanggal" name="tanggal" type="date" className={field} />
          </div>
          <div>
            <label htmlFor="catatan" className="mb-1.5 block text-sm font-medium text-henna">Catatan / referensi motif</label>
            <textarea id="catatan" name="catatan" rows={3} placeholder="Ceritakan keinginan Anda" className={`${field} py-3`} />
          </div>
          <motion.button
            type="submit"
            disabled={sending}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="inline-flex min-h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-terracotta font-medium text-white disabled:opacity-60"
          >
            <MessageCircle size={18} aria-hidden /> Kirim via WhatsApp
          </motion.button>
        </motion.form>
      </div>
    </section>
  );
}
