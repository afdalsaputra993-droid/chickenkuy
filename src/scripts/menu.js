// Menu client script — variant change handler + reveal animation.
// No Bootstrap JS needed for this section.
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MotionPathPlugin } from "gsap/MotionPathPlugin";
gsap.registerPlugin(ScrollTrigger, MotionPathPlugin);
import { formatRupiah, buildOrderLink } from "@/utils/order.js";

const tl = gsap.timeline({
  defaults: {
    ease: "power3.out",
  },
  scrollTrigger: {
    trigger: "#menu",
    start: "top 75%",
  },
});

tl.from(".menu-eyebrow", {
  y: 50,
  opacity: 0,
  duration: 0.8,
})
  .from(
    "#menu-title",
    {
      y: 50,
      opacity: 0,
      duration: 0.8,
    },
    "-=0.4",
  )
  .from(
    ".menu-intro",
    {
      y: 50,
      opacity: 0,
      duration: 0.8,
    },
    "0.5",
  );

const mm = gsap.matchMedia();

mm.add("(min-width: 1024px", () => {
  gsap.from(".menu-card", {
    y: 60,
    opacity: 0,
    duration: 0.8,
    ease: "power3.out",
    stagger: 0.3,
    scrollTrigger: {
      trigger: ".menu-card",
      start: "top 85%",
      once: true,
    },
  });
});

mm.add("(max-width: 1024px", () => {
  gsap.utils.toArray(".menu-card").forEach((card) => {
    gsap.from(card, {
      y: 60,
      opacity: 0,
      duration: 0.8,
      ease: "power3.out",
      clearProps: "transform",
      scrollTrigger: {
        trigger: card,
        start: "top 85%",
        once: true,
      },
    });
  });
});

function initMenu() {
  const grid = document.getElementById("menu");
  if (!grid) return;

  // 1) Variant change handler (event delegation)
  grid.addEventListener("change", (e) => {
    const radio = e.target;
    if (!(radio instanceof HTMLInputElement) || !radio.matches(".btn-check"))
      return;

    const card = radio.closest("[data-menu-card]");
    if (!card) return;

    const price = Number(radio.dataset.price);
    const variant = radio.dataset.variant || "";
    const nameEl = card.querySelector(".menu-name");
    const itemName = nameEl?.textContent?.trim() || "";

    const priceDisplay = card.querySelector("[data-price-display]");
    if (priceDisplay) priceDisplay.textContent = formatRupiah(price);

    const orderBtn = card.querySelector("[data-order-btn]");
    if (orderBtn instanceof HTMLAnchorElement) {
      orderBtn.href = buildOrderLink(itemName, variant, price);
    }
  });

  // 2) Reveal animation via IntersectionObserver (no ScrollTrigger plugin)
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initMenu);
} else {
  initMenu();
}

gsap.to("#menu .ayam", {
  motionPath: {
    path: "#menu #garisAyam",
    align: "#menu #garisAyam",
    alignOrigin: [0.5, 0.5],
    autoRotate: true,
  },
  duration: 10,
  ease: "none",
  repeat: -1,
});
