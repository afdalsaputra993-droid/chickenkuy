// Menu data — single source of truth.
// ⚠ IMPORTANT: all names, prices, variants and descriptions below are
// EXAMPLES and MUST be matched with the real menu & prices before going live.
// The "habis" label on item 4 demonstrates the sold-out UI — set to null
// when the item is back in stock.

export const menuIntro = {
  eyebrow: "Menu",
  title: "Menu & Harga",
  text: "Pilih menu favoritmu, lalu pesan lewat GoFood.",
};

export const menuItems = [
  {
    id: "chicken-original",
    name: "Chicken Original",
    description:
      "Ayam goreng berbumbu dengan kulit renyah, digoreng saat dipesan.",
    image: "chicken-original.webp",
    alt: "Ayam goreng crispy keemasan",
    label: "terlaris", // "terlaris" | "pedas" | "habis" | null
    variantLabel: "Pilih potongan",
    variants: [
      { name: "Paha", price: 7000 },
      { name: "Dada", price: 7000 },
      { name: "Sayap", price: 7000 },
    ],
  },
  {
    id: "chicken-geprek",
    name: "Chicken Geprek",
    description:
      "Ayam crispy digeprek dengan sambal segar, level pedas bisa dipilih.",
    image: "chicken-geprek.webp",
    alt: "Ayam geprek dengan sambal",
    label: "pedas",
    variantLabel: "Pilih level pedas",
    variants: [
      { name: "Sedang", price: 9000 },
      { name: "Pedas", price: 9000 },
      { name: "Extra Pedas", price: 9000 },
    ],
  },
  {
    id: "ayam-nasi",
    name: "Paket Hemat Ayam + Nasi",
    description:
      "Satu potong ayam dan nasi hangat.",
    image: "ayam-nasi.webp",
    alt: "Paket hemat ayam dan nasi",
    label: null,
    variantLabel: "Pilih potongan",
    variants: [
      { name: "Paha", price: 10000 },
      { name: "Dada", price: 10000 },
    ],
  },
  {
    id: "geprek-nasi",
    name: "chicken geprek dan nasi hangat",
    description: "chicken geprek + sambal dan nasi siap disajikan.",
    image: "geprek-nasi.webp",
    alt: "Paket geprek dan nasi",
    label: "habis",
    variantLabel: "Pilih berat",
    variants: [
      { name: "1", price: 11000 },
    ],
  },
];

export const menuLabels = {
  terlaris: "Terlaris",
  pedas: "Pedas",
  habis: "Habis",
};