// Shared helpers — used by both SSR (Menu.astro) and the client script.
// Must produce identical results on both sides.

import { WA_NUMBER, WA_MESSAGE, waHref } from "@/utils/whatsApp.js";

const rupiahFormatter = new Intl.NumberFormat("id-ID", {
  style: "currency",
  currency: "IDR",
  maximumFractionDigits: 0,
});

export function formatRupiah(amount) {
  return rupiahFormatter.format(amount);
}

// Message format: "Halo {site.name}, saya mau pesan {name} ({variant}) - {price}"
export function buildOrderLink(name, variant, price) {
  const message = `Halo ChickenKuy, saya mau pesan ${name} (${variant}) - ${formatRupiah(price)}`;
  return `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(message)}`;
}