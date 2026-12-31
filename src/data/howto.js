// ============================================================================
// CARA MENGEDIT SECTION "CARA PESAN"
// ============================================================================
// - Ubah teks: edit field `title` dan `text` di tiap langkah.
// - Ganti ikon: tulis nama ikon Bootstrap Icons TANPA awalan "bi-"
//     (cari di https://icons.getbootstrap.com — contoh: "grid", "whatsapp").
// - Tambah langkah: tambahkan satu objek ke array `howtoSteps`.
//     Hapus langkah: hapus objeknya.
//     Nomor langkah, jumlah kolom, dan animasi menyesuaikan otomatis.
// - Tambah link pada langkah: tambahkan field `link: { label, href }`.
//     Hapus field-nya jika tidak perlu.
//     - href diawali "#"  → anchor internal, tab yang sama.
//     - href diawali "http" → tautan eksternal, buka tab baru.
// - Matikan catatan bawah: set `howtoNote.show = false`
//     atau kosongkan `howtoNote.text = ""`. Catatan tidak dirender sama sekali.
//
// SEMUA teks bawaan adalah CONTOH netral. Samakan dengan alur asli Oji
// (misalnya jika pembayaran hanya di tempat) dan jangan bertentangan
// dengan jawaban FAQ.
// ============================================================================

export const howtoIntro = {
  eyebrow: "Cara Pesan",
  title: "Pesan Itu Gampang",
  text: "Ikuti empat langkah sederhana ini untuk menikmati ayam favoritmu.",
};

export const howtoSteps = [
  {
    title: "Pilih menu",
    text: "Lihat daftar menu, lalu pilih varian yang kamu mau.",
    icon: "grid",
    link: { label: "Lihat menu", href: "#menu" },
  },
  {
    title: "Tekan tombol Pesan",
    text: "WhatsApp akan terbuka dengan pesan yang sudah terisi otomatis.",
    icon: "whatsapp",
  },
  {
    title: "Kirim dan konfirmasi",
    text: "Kirim pesanmu, lalu tunggu konfirmasi dari kami untuk memastikan pesanan.",
    icon: "send-check",
  },
  {
    title: "Ambil atau diantar",
    text: "Ambil pesananmu di lapak, atau tunggu diantar sesuai kesepakatan.",
    icon: "bag-check",
  },
];

export const howtoNote = {
  show: true,
  icon: "info-circle",
  text: "Untuk pesanan antar atau pre-order, tanyakan ketentuannya saat memesan lewat WhatsApp.",
};