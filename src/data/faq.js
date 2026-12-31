// FAQ section — single source of truth.
// SEMUA jawaban ini adalah CONTOH netral tanpa klaim spesifik
// (tarif, jam, nama bank, jumlah minimal).
// Ganti dengan aturan asli Oji sebelum website dipublikasikan,
// dan jangan menulis janji yang tidak bisa dipenuhi.
// Jam buka sengaja diarahkan ke section Lokasi agar tidak tertulis ganda.

export const faqIntro = {
  eyebrow: "FAQ",
  title: "Pertanyaan yang Sering Diajukan",
  text: "Jawaban singkat untuk hal-hal yang sering ditanyakan pembeli.",
};

export const faqContact = {
  title: "Masih ada pertanyaan?",
  text: "Tanyakan langsung kepada kami lewat WhatsApp.",
  buttonLabel: "Tanya via WhatsApp",
  // Ganti pesan pembuka ini sesuai kebutuhan
  waMessage: "Halo, saya mau bertanya tentang",
};

export const faqItems = [
  {
    id: "antar",
    question: "Apakah bisa diantar, dan sampai mana areanya?",
    answer:
      "Kami melayani pengantaran untuk area tertentu di sekitar lokasi lapak. Silakan hubungi kami lewat WhatsApp untuk memastikan alamat Anda masuk jangkauan dan menanyakan ongkos kirimnya.",
  },
  {
    id: "pembayaran",
    question: "Metode pembayaran apa saja yang diterima?",
    answer:
      "Pembayaran dapat dilakukan langsung di lapak. Untuk pemesanan lewat WhatsApp, silakan tanyakan metode pembayaran yang tersedia saat Anda memesan.",
  },
  {
    id: "preorder",
    question: "Apakah perlu pre-order, dan sampai jam berapa batas pesannya?",
    answer:
      "Pembelian langsung di lapak tidak perlu pre-order. Untuk pesanan yang ingin disiapkan lebih dulu, silakan pesan lewat WhatsApp dan tanyakan batas waktu pemesanan pada hari yang Anda inginkan.",
  },
  {
    id: "acara",
    question: "Apakah menerima pesanan dalam jumlah besar atau untuk acara?",
    answer:
      "Ya, kami dapat melayani pesanan dalam jumlah besar. Sebaiknya pesan beberapa hari sebelumnya lewat WhatsApp agar persiapannya cukup, dan sebutkan jumlah serta tanggal yang dibutuhkan.",
  },
  {
    id: "jam-buka",
    question: "Jam berapa buka, dan apakah libur pada hari tertentu?",
    answer:
      "Jam buka lengkap per hari dapat dilihat pada bagian Lokasi & Jam Buka.",
    link: { label: "Lihat jam buka", href: "#lokasi" },
  },
];