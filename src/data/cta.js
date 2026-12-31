// ============================================================================
// CTA BANNER & FLOATING WHATSAPP — CARA MENGEDIT
// ============================================================================
//
// BANNER CTA (section dengan id="pesan")
// - Ubah `title` dan `text` untuk mengubah judul & kalimat pendukung.
// - `primary.label` = teks tombol hijau utama (WhatsApp).
// - `primary.message` = teks otomatis yang muncul di WhatsApp saat tombol diklik.
// - `secondary.label` = teks tombol kedua.
// - `secondary.href` = tujuan tombol kedua. Diawali "#" → anchor internal,
//     diawali "http" → buka tab baru.
//
// TOMBOL MELAYANG (Floating WhatsApp)
// - Matikan sepenuhnya: set `floatingWa.enabled = false`
//     (komponen tidak merender apa pun, script tidak aktif).
// - `label` = teks visual di sebelah ikon (muncul di desktop saat hover).
// - `ariaLabel` = nama untuk pembaca layar (wajib deskriptif).
// - `message` = teks otomatis yang muncul di WhatsApp saat tombol diklik.
// - `heroSelector` & `ctaSelector` HANYA diubah bila id section berubah.
//     `heroSelector`  → tombol melayang mulai tampil setelah hero.
//     `ctaSelector`   → tombol melayang bersembunyi saat banner terlihat.
//
// Semua teks bawaan adalah CONTOH netral; sesuaikan dengan gaya bahasa Oji.
// ============================================================================

export const ctaBanner = {
  title: "Lapar? Pesan sekarang.",
  text: "Pilih menu favoritmu dan pesan lewat WhatsApp dalam hitungan detik.",
  primary: {
    label: "Pesan via WhatsApp",
    message: "Halo Chicken Kuy, saya mau pesan",
  },
  secondary: {
    label: "Lihat Menu",
    href: "#menu",
  },
};

export const floatingWa = {
  enabled: true,
  label: "Chat WhatsApp",
  ariaLabel: "Chat Chicken Kuy lewat WhatsApp",
  message: "Halo Chicken Kuy, saya mau bertanya",
  heroSelector: "#hero",
  ctaSelector: "#pesan",
};