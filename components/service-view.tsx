"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Check, MapPin, MessageCircle } from "lucide-react";
import { fadeUp, rise3d, stagger, swing3d, viewport } from "@/lib/motion";
import { mapsLink, site, waLink } from "@/lib/config";
import { services, type Service } from "@/lib/services";
import Backdrop from "@/components/three-d/backdrop";
import { Tilt, TiltLayer } from "@/components/three-d/tilt";
import Navbar from "@/components/sections/navbar";
import Footer from "@/components/sections/footer";
import SectionHeading from "@/components/section-heading";
import FaqList from "@/components/faq-list";

const rupiah = (n: number) => `Rp ${new Intl.NumberFormat("id-ID").format(n)}`;

export default function ServiceView({ service: s }: { service: Service }) {
  const others = services.filter((o) => o.slug !== s.slug);
  const wa = waLink(`Halo Anjeli Henna, saya tertarik dengan ${s.name}. Boleh tahu jadwal dan detailnya?`);

  return (
    <>
      <Backdrop />
      <Navbar />
      <main className="relative z-10 overflow-x-clip">
        {/* Hero layanan */}
        <section className="mx-auto grid max-w-6xl items-center gap-12 px-5 pb-20 pt-36 lg:grid-cols-2">
          <motion.div variants={stagger(0.12)} initial="hidden" animate="show">
            <motion.nav variants={fadeUp} aria-label="Breadcrumb" className="mb-5 text-sm text-muted">
              <ol className="flex flex-wrap items-center gap-2">
                <li><Link href="/" className="cursor-pointer hover:text-terracotta">Beranda</Link></li>
                <li aria-hidden>›</li>
                <li><Link href="/#layanan" className="cursor-pointer hover:text-terracotta">Layanan</Link></li>
                <li aria-hidden>›</li>
                <li aria-current="page" className="font-medium text-henna">{s.name}</li>
              </ol>
            </motion.nav>
            <motion.h1 variants={fadeUp} className="font-serif text-5xl font-semibold leading-[1.05] text-henna sm:text-6xl">{s.h1}</motion.h1>
            <motion.p variants={fadeUp} className="mt-6 text-lg leading-relaxed text-muted">{s.intro}</motion.p>
            {s.priceFrom && (
              <motion.p variants={fadeUp} className="mt-5 inline-flex rounded-full bg-white/80 px-4 py-2 text-sm font-medium text-henna shadow-sm">
                Harga mulai dari {rupiah(s.priceFrom)}
              </motion.p>
            )}
            <motion.div variants={fadeUp} className="mt-8 flex flex-col gap-3 sm:flex-row">
              <motion.a href={wa} target="_blank" rel="noopener noreferrer" whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}
                className="inline-flex min-h-12 cursor-pointer items-center justify-center gap-2 rounded-full bg-terracotta px-8 font-medium text-white shadow-[0_10px_30px_-10px_rgba(180,83,42,0.7)]">
                <MessageCircle size={18} aria-hidden /> Tanya & Booking via WhatsApp
              </motion.a>
              <motion.a href={mapsLink} target="_blank" rel="noopener noreferrer" whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}
                className="inline-flex min-h-12 cursor-pointer items-center justify-center gap-2 rounded-full border border-henna/30 bg-white/70 px-8 font-medium text-henna">
                <MapPin size={18} aria-hidden /> Lokasi di Madiun
              </motion.a>
            </motion.div>
          </motion.div>

          <motion.div variants={stagger()} initial="hidden" animate="show">
            <Tilt variants={rise3d} max={10} wrapperClassName="mx-auto max-w-md" className="aspect-[4/5] rounded-[2rem] shadow-[0_30px_70px_-30px_rgba(90,42,24,0.75)]">
              <div className="absolute inset-0 overflow-hidden rounded-[2rem]">
                <Image src={s.cover.src} alt={s.cover.alt} fill priority sizes="(min-width:1024px) 450px, 90vw" className="object-cover" />
              </div>
              <TiltLayer z={70} className="absolute bottom-6 left-6">
                <span className="rounded-full bg-white/95 px-4 py-2 text-sm font-medium text-henna shadow-lg">{site.tagline}</span>
              </TiltLayer>
            </Tilt>
          </motion.div>
        </section>

        {/* Yang didapat */}
        <section className="bg-sand/85 px-5 py-20">
          <div className="mx-auto max-w-6xl">
            <SectionHeading eyebrow="Layanan" title={`Yang Anda dapatkan dari ${s.name}`} />
            <div className="mt-12 grid items-center gap-10 lg:grid-cols-2">
              <motion.ul variants={stagger(0.12)} initial="hidden" whileInView="show" viewport={viewport} className="space-y-4">
                {s.includes.map((t) => (
                  <motion.li key={t} variants={swing3d} className="flex items-start gap-3 rounded-2xl bg-white p-4 text-henna shadow-[0_10px_28px_-18px_rgba(90,42,24,0.5)]">
                    <Check size={20} className="mt-0.5 shrink-0 text-terracotta" aria-hidden /> {t}
                  </motion.li>
                ))}
              </motion.ul>
              <motion.div variants={stagger(0.12)} initial="hidden" whileInView="show" viewport={viewport} className="grid grid-cols-3 gap-3">
                {s.gallery.map((g) => (
                  <Tilt key={g.src} variants={rise3d} max={12} wrapperClassName="h-full" className="aspect-[3/4] rounded-2xl shadow-[0_18px_40px_-22px_rgba(90,42,24,0.6)]">
                    <div className="absolute inset-0 overflow-hidden rounded-2xl">
                      <Image src={g.src} alt={g.alt} fill sizes="(min-width:1024px) 200px, 30vw" className="object-cover" />
                    </div>
                  </Tilt>
                ))}
              </motion.div>
            </div>
          </div>
        </section>

        {/* Proses */}
        <section className="mx-auto max-w-6xl px-5 py-20">
          <SectionHeading eyebrow="Proses" title="Alur pemesanan" />
          <motion.ol variants={stagger(0.14)} initial="hidden" whileInView="show" viewport={viewport} className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {s.steps.map((st, i) => (
              <motion.li key={st.title} variants={rise3d} whileHover={{ y: -6 }} className="rounded-3xl bg-white p-6 shadow-[0_14px_36px_-22px_rgba(90,42,24,0.55)]">
                <span className="flex size-10 items-center justify-center rounded-full bg-terracotta font-semibold text-white">{i + 1}</span>
                <h3 className="mt-4 font-serif text-2xl font-semibold text-henna">{st.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{st.desc}</p>
              </motion.li>
            ))}
          </motion.ol>
        </section>

        {/* Tips */}
        <section className="px-5 pb-20">
          <motion.div variants={rise3d} initial="hidden" whileInView="show" viewport={viewport} className="mx-auto max-w-4xl rounded-[2rem] bg-henna p-8 text-cream shadow-[0_30px_70px_-30px_rgba(90,42,24,0.85)] sm:p-12">
            <h2 className="font-serif text-3xl font-semibold sm:text-4xl">{s.tips.title}</h2>
            <ul className="mt-6 space-y-3">
              {s.tips.items.map((t) => (
                <li key={t} className="flex items-start gap-3 text-cream/90">
                  <Check size={18} className="mt-1 shrink-0 text-[#e6bf72]" aria-hidden /> {t}
                </li>
              ))}
            </ul>
          </motion.div>
        </section>

        {/* FAQ */}
        <section className="bg-sand/85 px-5 py-20">
          <div className="mx-auto max-w-3xl">
            <SectionHeading eyebrow="FAQ" title={`Pertanyaan tentang ${s.name}`} />
            <div className="mt-12"><FaqList faqs={s.faqs} /></div>
          </div>
        </section>

        {/* Layanan lain (tautan internal) + CTA */}
        <section className="mx-auto max-w-6xl px-5 py-20">
          <SectionHeading eyebrow="Layanan lainnya" title="Lihat layanan kami yang lain" />
          <motion.div variants={stagger(0.12)} initial="hidden" whileInView="show" viewport={viewport} className="mt-10 grid gap-4 sm:grid-cols-3">
            {others.map((o) => (
              <motion.div key={o.slug} variants={rise3d} whileHover={{ y: -6 }}>
                <Link href={`/layanan/${o.slug}`} className="flex min-h-24 cursor-pointer items-center justify-between gap-4 rounded-3xl bg-white p-6 shadow-[0_14px_36px_-22px_rgba(90,42,24,0.55)]">
                  <span>
                    <span className="block font-serif text-2xl font-semibold text-henna">{o.name} Madiun</span>
                    <span className="mt-1 block text-sm text-muted">{o.short}</span>
                  </span>
                  <ArrowRight className="shrink-0 text-terracotta" size={20} aria-hidden />
                </Link>
              </motion.div>
            ))}
          </motion.div>
          <motion.div variants={rise3d} initial="hidden" whileInView="show" viewport={viewport} className="mt-14 rounded-3xl bg-white p-8 text-center shadow-[0_24px_54px_-28px_rgba(90,42,24,0.6)]">
            <h2 className="font-serif text-3xl font-semibold text-henna">Siap booking {s.name}?</h2>
            <address className="mx-auto mt-3 max-w-xl text-muted not-italic">{site.address}</address>
            <motion.a href={wa} target="_blank" rel="noopener noreferrer" whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}
              className="mt-6 inline-flex min-h-12 cursor-pointer items-center justify-center gap-2 rounded-full bg-terracotta px-8 font-medium text-white">
              <MessageCircle size={18} aria-hidden /> WhatsApp {site.whatsappDisplay}
            </motion.a>
          </motion.div>
        </section>
      </main>
      <div className="relative z-10"><Footer /></div>
    </>
  );
}
