// Location & hours — single source of truth.
// SEMUA nilai di bawah ini adalah CONTOH. Samakan dengan lokasi asli
// sebelum website dipublikasikan.

export const locationIntro = {
  eyebrow: "Lokasi",
  title: "Lokasi & Jam Buka",
  text: "Mampir langsung ke lapak kami atau cek jam buka sebelum datang.",
};

export const locationInfo = {
  // Ganti dengan alamat asli lapak
  address: "perum pepabri, kudaile, Slawi, Kabupaten Tegal, Jawa Tengah",
  // Ganti dengan patokan nyata (dekat apa, sebelah mana)
  landmark: "Dekat minimarket dan warung kopi di pinggir jalan utama",
  // Setelah lapak terdaftar di Google Maps:
  //   1) Buka Google Maps → cari "Chicken Kuy Slawi"
  //   2) Bagikan → Sematkan peta → salin nilai src="..."
  //   3) Ganti mapEmbedSrc dengan URL tersebut
  mapsQuery: "Slawi, Kabupaten Tegal, Jawa Tengah",
  mapEmbedSrc:
    "https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d247.52106124713652!2d109.13420488619623!3d-6.969513565604903!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e0!3m2!1sid!2sid!4v1798701908742!5m2!1sid!2sid",
  // Ganti file di src/assets/location/ dengan nama sama (jpg/webp, rasio 4:3)
  storefrontImage: "1.webp",
  storefrontAlt: "Tampak depan lapak Chicken Kuy di Slawi",
};

// hoursConfig.mode:
//   "table"   → tabel 7 hari, hari ini disorot (default)
//   "summary" → ringkas satu baris per grup (Senin–Jumat, dst.)
// Ganti mode tanpa ubah kode lain.
export const hoursConfig = {
  mode: "summary",
  timezone: "Asia/Jakarta",
  note: "Jam buka dapat berubah pada hari libur.", // "" untuk sembunyikan
  // Nilai jam di bawah adalah CONTOH. Format 24 jam "HH:MM".
  // Hari tutup: { day: "Minggu", closed: true } — tanpa open/close.
  hours: [
    { day: "Senin", open: "09:00", close: "21:00" },
    { day: "Selasa", open: "09:00", close: "21:00" },
    { day: "Rabu", open: "09:00", close: "21:00" },
    { day: "Kamis", open: "09:00", close: "21:00" },
    { day: "Jumat", closed: true },
    { day: "Sabtu", open: "09:00", close: "21:00" },
    { day: "Minggu", open: "09:00", close: "21:00" },
  ],
};
