# Anjeli Henna

Website jasa **henna & nail art** di Madiun — Next.js (App Router), TypeScript, Tailwind CSS, dan Framer Motion dengan tampilan 3D.

## Menjalankan

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # build produksi
```

## Mengubah isi

- Nomor WhatsApp, alamat, Instagram, jam buka: `lib/config.ts`
- Foto: `public/images/` dan daftar di `lib/images.ts`
- Harga paket: `components/sections/pricing.tsx`

## SEO

Sudah terpasang: metadata + canonical, Open Graph/Twitter, JSON-LD (BeautySalon/LocalBusiness, Service, BreadcrumbList, FAQPage), `sitemap.xml`, `robots.txt`, `llms.txt`, ikon dari logo, dan 4 halaman layanan (`/layanan/*`).

Environment variable (Vercel → Settings → Environment Variables):

| Nama | Isi |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | Alamat situs final, mis. `https://anjelihenna.com` (tanpa slash di akhir) |
| `GOOGLE_SITE_VERIFICATION` | Kode verifikasi dari Google Search Console |
| `BING_SITE_VERIFICATION` | Kode verifikasi dari Bing Webmaster Tools |

Data layanan/teks SEO: `lib/services.ts`, FAQ: `lib/faq.ts`, skema: `lib/schema.ts`.
