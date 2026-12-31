// Footer — GSAP reveal + client-side year update.
import { gsap } from "gsap";

function updateYear() {
  const el = document.querySelector("[data-year]");
  if (!el) return;
  el.textContent = String(new Date().getFullYear());
}

function initAnimations() {
  const els = document.querySelectorAll("[data-footer-animate]");
  if (!els.length) return;

  const mm = gsap.matchMedia();
  mm.add("(prefers-reduced-motion: no-preference)", () => {
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting);
        if (!visible.length) return;

        gsap.from(
          visible.map((e) => e.target),
          {
            opacity: 0,
            y: 16,
            duration: 0.5,
            ease: "power2.out",
            stagger: 0.08,
          }
        );

        visible.forEach((e) => io.unobserve(e.target));
      },
      { threshold: 0.15 }
    );

    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  });
}

function init() {
  updateYear();
  initAnimations();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", init);
} else {
  init();
}