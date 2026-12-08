import { img } from "@/lib/images";
import type { Faq } from "@/lib/faq";

export type Service = {
  slug: string;
  name: string;
  tag: "Henna" | "Nail";
  short: string; // deskripsi singkat untuk kartu
  metaTitle: string;
  metaDescription: string;
  h1: string;
  intro: string;
  includes: string[];
  steps: { title: string; desc: string }[];
  tips: { title: string; items: string[] };
  faqs: Faq[];
  cover: { src: string; alt: string };
  gallery: { src: string; alt: string }[];
  // Hanya isi bila harga sudah dipastikan pemilik — dipakai untuk tampilan & data terstruktur.
  priceFrom?: number;
};

export const services: Service[] = [
  {
    slug: "henna-pengantin-madiun",
    name: "Henna Pengantin",
    tag: "Henna",
    short: "Motif penuh tangan & kaki, desain eksklusif sesuai busana dan adat.",
    metaTitle: "Henna Pengantin Madiun — Motif Eksklusif Tangan & Kaki",
    metaDescription:
      "Jasa henna pengantin di Madiun oleh Anjeli Henna sejak 2017. Motif tangan dan kaki dirancang sesuai busana dan adat. Booking via WhatsApp.",
    h1: "Henna Pengantin Madiun",
    intro:
      "Henna pengantin adalah bagian dari rangkaian hari bahagia. Di Anjeli Henna, motif dirancang menyesuaikan busana, adat, dan selera pengantin — dari motif tradisional yang rapat hingga gaya modern yang lebih ringan. Kami menekuni henna art di Madiun sejak 2017.",
    includes: [
      "Konsultasi motif sesuai busana dan konsep acara",
      "Pilihan gaya: tradisional, Arab, India, atau modern minimalis",
      "Pengerjaan tangan dan kaki, dengan jumlah area sesuai kesepakatan",
      "Panduan perawatan agar warna lebih pekat dan tahan lama",
    ],
    steps: [
      { title: "Konsultasi", desc: "Kirim tanggal acara, foto busana, dan referensi motif lewat WhatsApp." },
      { title: "Pilih desain", desc: "Kami bantu menentukan motif dan area yang akan dihias." },
      { title: "Jadwal & DP", desc: "Tanggal dan jam dikonfirmasi, lalu DP mengunci slot Anda." },
      { title: "Hari pengerjaan", desc: "Pengerjaan dilakukan dengan rapi, disertai arahan perawatan setelahnya." },
    ],
    tips: {
      title: "Persiapan & perawatan henna pengantin",
      items: [
        "Jadwalkan henna 1–2 hari sebelum acara agar warna sempat matang.",
        "Bersihkan dan keringkan kulit, hindari krim atau minyak sebelum pengerjaan.",
        "Biarkan pasta mengering dan jangan terkena air selama beberapa jam setelah pengerjaan.",
        "Beri tahu kami bila punya alergi atau kulit sensitif sebelum mulai.",
      ],
    },
    faqs: [
      { q: "Kapan sebaiknya henna pengantin dikerjakan?", a: "Umumnya 1–2 hari sebelum acara agar warna sempat menggelap dan matang. Kami akan menyarankan jadwal terbaik saat booking." },
      { q: "Berapa lama pengerjaannya?", a: "Tergantung kerumitan motif dan jumlah area. Tanyakan estimasi waktu saat konsultasi agar bisa disesuaikan dengan agenda rias Anda." },
      { q: "Apakah bisa memakai referensi motif sendiri?", a: "Bisa. Kirim foto referensi lewat WhatsApp, lalu kami sesuaikan dengan bentuk tangan dan area yang akan dihias." },
    ],
    cover: img.henna.arm,
    gallery: [img.henna.couple, img.henna.palms, img.henna.rings],
  },
  {
    slug: "henna-pesta-madiun",
    name: "Henna Pesta & Harian",
    tag: "Henna",
    short: "Motif simpel hingga sedang untuk acara keluarga, wisuda, atau sekadar gaya.",
    metaTitle: "Henna Pesta & Harian Madiun — Mulai Rp 300 Ribu",
    metaDescription:
      "Henna pesta, wisuda, dan harian di Madiun. Motif simpel hingga sedang, pengerjaan rapi oleh Anjeli Henna. Harga mulai Rp 300 ribu, booking via WhatsApp.",
    h1: "Henna Pesta & Harian Madiun",
    intro:
      "Tidak harus menunggu pernikahan untuk bergaya dengan henna. Untuk acara keluarga, wisuda, pengajian, atau sekadar ingin tampil beda, tersedia motif simpel hingga sedang yang dikerjakan rapi. Harga mulai dari sekitar Rp 300 ribu, menyesuaikan motif dan area.",
    includes: [
      "Motif simpel hingga sedang untuk satu atau dua tangan/kaki",
      "Pilihan motif bunga, daun, geometris, atau minimalis",
      "Bisa memakai referensi motif dari Anda",
      "Panduan perawatan setelah pengerjaan",
    ],
    steps: [
      { title: "Pilih motif", desc: "Kirim referensi atau minta rekomendasi motif lewat WhatsApp." },
      { title: "Tentukan jadwal", desc: "Pilih tanggal dan jam yang masih tersedia." },
      { title: "Pengerjaan", desc: "Henna dikerjakan rapi sesuai motif yang disepakati." },
      { title: "Perawatan", desc: "Ikuti arahan perawatan agar warna lebih pekat dan awet." },
    ],
    tips: {
      title: "Tips agar henna harian lebih awet",
      items: [
        "Jangan mengelupas pasta kering secara paksa; biarkan lepas sendiri.",
        "Hindari air dan sabun beberapa jam pertama setelah pasta dilepas.",
        "Oleskan sedikit minyak setelah pasta dilepas untuk membantu warna bertahan.",
        "Warna akan menggelap dalam 24–48 jam, ini normal.",
      ],
    },
    faqs: [
      { q: "Berapa harga henna pesta dan harian?", a: "Mulai dari sekitar Rp 300 ribu, tergantung motif dan area yang dihias. Kirim referensi lewat WhatsApp untuk estimasi yang lebih pasti." },
      { q: "Berapa lama henna bertahan?", a: "Umumnya sekitar 1–2 minggu, tergantung jenis kulit dan perawatan." },
      { q: "Apakah bisa datang tanpa janji?", a: "Sebaiknya booking dulu lewat WhatsApp agar jadwal Anda terjamin." },
    ],
    cover: img.henna.hands,
    gallery: [img.henna.group, img.henna.rings, img.henna.palms],
    priceFrom: 300000,
  },
  {
    slug: "nail-art-madiun",
    name: "Nail Art",
    tag: "Nail",
    short: "Desain custom: minimalis, glitter, chrome, hingga hand-painted.",
    metaTitle: "Nail Art Madiun — Desain Custom Mulai Rp 300 Ribu",
    metaDescription:
      "Nail art custom di Madiun: minimalis, glitter, chrome, hingga hand-painted. Anjeli Henna, harga mulai Rp 300 ribu. Booking via WhatsApp.",
    h1: "Nail Art Madiun",
    intro:
      "Kuku adalah kanvas kecil yang bisa bercerita. Kami mengerjakan nail art custom — dari gaya minimalis dan glitter, efek chrome, hingga lukisan tangan — sesuai warna dan karakter Anda. Harga mulai dari sekitar Rp 300 ribu, menyesuaikan tingkat detail desain.",
    includes: [
      "Konsultasi warna dan desain sesuai acara atau busana",
      "Pilihan gaya: minimalis, glitter, chrome, french, hand-painted",
      "Bisa memakai referensi desain dari Anda",
      "Panduan perawatan agar nail art tahan lebih lama",
    ],
    steps: [
      { title: "Kirim referensi", desc: "Kirim foto desain atau ceritakan warna dan gaya yang diinginkan." },
      { title: "Konfirmasi desain", desc: "Kami sesuaikan dengan bentuk dan panjang kuku Anda." },
      { title: "Jadwal", desc: "Pilih tanggal dan jam yang tersedia." },
      { title: "Pengerjaan", desc: "Nail art dikerjakan rapi, lengkap dengan arahan perawatan." },
    ],
    tips: {
      title: "Merawat nail art agar awet",
      items: [
        "Gunakan sarung tangan saat mencuci piring atau memakai bahan pembersih.",
        "Jangan mencongkel atau mengelupas kuku; kunjungi kami bila ada yang terangkat.",
        "Oleskan minyak kutikula secara rutin agar kuku tetap sehat.",
        "Hindari memakai kuku sebagai alat pembuka atau pengungkit.",
      ],
    },
    faqs: [
      { q: "Berapa harga nail art?", a: "Mulai dari sekitar Rp 300 ribu, tergantung tingkat detail desain. Kirim referensi lewat WhatsApp untuk estimasi." },
      { q: "Apakah bisa membawa desain referensi sendiri?", a: "Bisa. Kirim foto desainnya, lalu kami sesuaikan dengan bentuk dan panjang kuku Anda." },
      { q: "Bagaimana cara booking nail art?", a: "Hubungi WhatsApp atau DM Instagram, pilih desain dan jadwal, lalu kami konfirmasi slot Anda." },
    ],
    cover: img.nail.navy,
    gallery: [img.nail.tortoise, img.nail.glitter, img.nail.leopard],
    priceFrom: 300000,
  },
  {
    slug: "nail-extension-madiun",
    name: "Nail Extension",
    tag: "Nail",
    short: "Perpanjangan kuku gel dengan bentuk almond, square, atau coffin.",
    metaTitle: "Nail Extension Madiun — Perpanjangan Kuku Gel",
    metaDescription:
      "Nail extension di Madiun dengan pilihan bentuk almond, square, dan coffin. Anjeli Henna, hasil rapi sesuai desain Anda. Booking via WhatsApp.",
    h1: "Nail Extension Madiun",
    intro:
      "Ingin kuku lebih panjang dan rapi tanpa menunggu tumbuh? Nail extension memperpanjang kuku dengan bentuk pilihan Anda — almond, square, atau coffin — lalu dipercantik dengan desain yang dikehendaki. Hubungi kami untuk estimasi harga sesuai panjang dan desain.",
    includes: [
      "Pilihan bentuk: almond, square, coffin, atau sesuai referensi",
      "Pilihan panjang sesuai kenyamanan sehari-hari",
      "Bisa dipadukan dengan nail art",
      "Panduan perawatan agar hasil awet dan kuku asli tetap sehat",
    ],
    steps: [
      { title: "Konsultasi bentuk", desc: "Pilih bentuk dan panjang kuku yang paling nyaman untuk Anda." },
      { title: "Pilih desain", desc: "Tentukan warna dan desain, atau kirim referensi." },
      { title: "Jadwal", desc: "Konfirmasi tanggal dan jam pengerjaan." },
      { title: "Pengerjaan & perawatan", desc: "Extension dipasang rapi, lalu Anda mendapat arahan perawatan." },
    ],
    tips: {
      title: "Merawat nail extension",
      items: [
        "Hindari membuka kemasan atau mengungkit memakai ujung kuku.",
        "Gunakan sarung tangan saat aktivitas yang membasahi tangan lama.",
        "Jangan mencabut extension sendiri; datang ke kami agar kuku asli tidak rusak.",
        "Oleskan minyak kutikula secara rutin.",
      ],
    },
    faqs: [
      { q: "Berapa harga nail extension?", a: "Harga menyesuaikan panjang dan desain. Hubungi kami lewat WhatsApp untuk estimasi." },
      { q: "Bentuk apa saja yang tersedia?", a: "Almond, square, coffin, atau bentuk lain sesuai referensi Anda." },
      { q: "Apakah kuku asli akan rusak?", a: "Pemasangan dan pelepasan yang benar membantu menjaga kuku asli. Karena itu, jangan mencabut extension sendiri." },
    ],
    cover: img.nail.gold,
    gallery: [img.nail.floral, img.nail.navy, img.nail.glitter],
  },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);
