// Ganti nomor WhatsApp & info bisnis di sini (format internasional tanpa +)
export const site = {
  name: "Anjeli Henna",
  tagline: "Henna & Nail Art Madiun",
  since: "2017",
  whatsapp: "6285802930268",
  whatsappDisplay: "+62 858-0293-0268",
  instagram: "@anjelihennamadiun__",
  instagramUrl: "https://www.instagram.com/anjelihennamadiun__/",
  address:
    "Dusun II RT 09 RW 03 No. 23, Dusun I, Ngetrep, Kec. Jiwan, Kabupaten Madiun, Jawa Timur 63161",
  hours: "Setiap hari, 09.00 – 20.00",
};

export const mapsLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.address)}`;

export const waLink = (text = "Halo Anjeli Henna, saya ingin booking.") =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;
