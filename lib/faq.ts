import { site } from "@/lib/config";

export type Faq = { q: string; a: string };

// FAQ halaman utama. Dipakai juga untuk data terstruktur FAQPage — isi harus sama dengan yang tampil di halaman.
export const homeFaqs: Faq[] = [
  {
    q: "Di mana lokasi Anjeli Henna di Madiun?",
    a: `Anjeli Henna berlokasi di ${site.address}. Untuk memastikan jadwal sebelum datang, hubungi kami lewat WhatsApp ${site.whatsappDisplay}.`,
  },
  {
    q: "Bagaimana cara booking henna atau nail art?",
    a: "Hubungi kami lewat WhatsApp atau kirim DM Instagram. Ceritakan acara, tanggal, dan motif yang diinginkan, lalu kami bantu memilih desain serta mengatur jadwal.",
  },
  {
    q: "Layanan apa saja yang tersedia?",
    a: "Henna pengantin, henna pesta dan harian, nail art, serta nail extension. Henna art sudah kami tekuni sejak 2017.",
  },
  {
    q: "Berapa lama henna bertahan?",
    a: "Umumnya sekitar 1–2 minggu, tergantung jenis kulit dan perawatan. Kami berikan panduan perawatan agar warna lebih pekat dan awet.",
  },
  {
    q: "Apakah henna aman untuk kulit saya?",
    a: "Beri tahu kami lebih dulu bila punya riwayat alergi atau kulit sensitif. Hindari juga henna instan berwarna hitam pekat yang mengandung bahan kimia keras (PPD), karena bisa memicu iritasi.",
  },
  {
    q: "Apakah bisa dikerjakan di lokasi acara?",
    a: "Ketersediaan layanan ke lokasi acara bergantung pada jadwal dan jarak. Tanyakan langsung lewat WhatsApp agar kami pastikan terlebih dulu.",
  },
];
