// ============================================================================
// FOOTER — CARA MENGEDIT
// ============================================================================
//
// PRINSIP SATU SUMBER DATA:
//   Nama usaha, tagline, nomor WhatsApp  →  src/data/site.js
//   Alamat, jam buka                     →  src/data/location.js
//   File ini HANYA untuk teks khusus footer:
//   navigasi, sosmed, kredit, hak cipta.
//
// MENAMBAH / MENGHAPUS NAVIGASI:
//   Edit array footerNav. Tambah objek { label, href } untuk menambah,
//   hapus untuk mengurangi. Hapus baris untuk section yang tidak dipasang
//   di halaman agar tidak ada link mati.
//
// MENGISI SOSMED:
//   Isi href untuk memunculkan ikon; kosongkan untuk menyembunyikan.
//   Jika SEMUA href kosong, blok sosmed tidak dirender sama sekali
//   (tanpa judul dan ruang kosong).
//
// MENGGANTI KREDIT:
//   footerCredit.text = teks kredit.
//   footerCredit.href = ""         → teks biasa tanpa link.
//   footerCredit.href = "https://..." → dirender sebagai link (tab baru).
//
// MEMASANG LOGO:
//   Letakkan file di src/assets/brand/ dengan nama sama dengan
//   footerBrand.logoImage. Isi null untuk menampilkan nama usaha
//   sebagai teks (default).
// ============================================================================

export const footerBrand = {
  logoImage: null,                 // ganti ke "logo.svg" setelah file ada di src/assets/brand/
  logoAlt: "Logo Chicken Kuy",
};

export const footerNav = [
  { label: "Galeri", href: "#galeri" },
  { label: "Cara Pesan", href: "#cara-pesan" },
  { label: "Menu", href: "#menu" },
  { label: "Lokasi", href: "#lokasi" },
  { label: "Tentang", href: "#tentang" },
  { label: "FAQ", href: "#faq" },
];

export const footerSocials = [
  { name: "Instagram", icon: "instagram", href: "" },
  { name: "TikTok", icon: "tiktok", href: "" },
  { name: "Facebook", icon: "facebook", href: "" },
];

export const footerCredit = {
  text: "Dibuat oleh Tyrexion",
  href: "",
};

export const footerLegal = {
  owner: "Chicken Kuy - Slawi by Oji",
};