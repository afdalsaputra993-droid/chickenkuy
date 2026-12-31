// CTA banner animation + floating WhatsApp visibility logic.
// No scroll events — uses IntersectionObserver only.
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { floatingWa } from "@/data/cta.js";
gsap.registerPlugin(ScrollTrigger);
/* ------------------------------------------------------------------
 * 1) Banner reveal (GSAP + IntersectionObserver)
 * ------------------------------------------------------------------ */
function initBanner() {
  const banner = document.getElementById("pesan");
  if (!banner) return;

  const targets = banner.querySelectorAll("[data-cta-animate]");
  if (!targets.length) return;

  const mm = gsap.matchMedia();
  mm.add("(prefers-reduced-motion: no-preference)", () => {
    let done = false;
    const io = new IntersectionObserver(
      (entries) => {
        if (done) return;
        if (entries.some((e) => e.isIntersecting)) {
          done = true;
          gsap.from(targets, {
            opacity: 0,
            y: 20,
            duration: 0.6,
            ease: "power3.out",
            stagger: 0.3,
            scrollTrigger: {
              trigger: targets,
              start: "top 85%",
            },
          });
          io.disconnect();
        }
      },
      { threshold: 0.2 },
    );
    io.observe(banner);
    return () => io.disconnect();
  });
}

/* ------------------------------------------------------------------
 * 2) Floating WhatsApp button — visibility logic
 * ------------------------------------------------------------------ */
function initFloating() {
  const button = document.querySelector("[data-floating-wa]");
  if (!button) return;

  const hero = document.querySelector(floatingWa.heroSelector);
  const cta = document.querySelector(floatingWa.ctaSelector);

  // Current state
  let heroPassed = !hero; // if no hero on page, assume passed
  let ctaVisible = false;
  let currentVisible = false;

  // GSAP animation handlers per reduced-motion preference
  let animateVisibility;
  const mm = gsap.matchMedia();

  mm.add("(prefers-reduced-motion: no-preference)", () => {
    animateVisibility = (visible) => {
      if (visible) {
        button.style.visibility = "visible";
        gsap.to(button, {
          opacity: 1,
          scale: 1,
          y: 0,
          duration: 0.3,
          ease: "power2.out",
          overwrite: "auto",
        });
      } else {
        gsap.to(button, {
          opacity: 0,
          scale: 0.85,
          y: 12,
          duration: 0.2,
          ease: "power2.in",
          overwrite: "auto",
          onComplete: () => {
            if (button.dataset.visible === "false") {
              button.style.visibility = "hidden";
            }
          },
        });
      }
    };
  });

  mm.add("(prefers-reduced-motion: reduce)", () => {
    animateVisibility = (visible) => {
      if (visible) {
        button.style.visibility = "visible";
        gsap.set(button, { opacity: 1, scale: 1, y: 0 });
      } else {
        gsap.set(button, { opacity: 0, scale: 0.85, y: 12 });
        button.style.visibility = "hidden";
      }
    };
  });

  // Update DOM attrs + animate
  function setVisible(visible, animate = true) {
    const changed = visible !== currentVisible;
    currentVisible = visible;
    button.dataset.visible = visible ? "true" : "false";

    if (visible) {
      button.removeAttribute("aria-hidden");
      button.removeAttribute("tabindex");
    } else {
      button.setAttribute("aria-hidden", "true");
      button.setAttribute("tabindex", "-1");
    }

    if (!animate) {
      // Immediate, no animation — used on init to avoid flash
      button.style.visibility = visible ? "visible" : "hidden";
      gsap.set(button, {
        opacity: visible ? 1 : 0,
        scale: visible ? 1 : 0.85,
        y: visible ? 0 : 12,
      });
      return;
    }

    if (!changed) return;
    animateVisibility?.(visible);
  }

  function updateVisibility() {
    setVisible(heroPassed && !ctaVisible, true);
  }

  // --- Initial state (synchronous) ---
  if (hero) {
    heroPassed = hero.getBoundingClientRect().bottom <= 0;
  }
  if (cta) {
    const rect = cta.getBoundingClientRect();
    ctaVisible = rect.top < window.innerHeight && rect.bottom > 0;
  }
  setVisible(heroPassed && !ctaVisible, false);

  // --- Observers ---
  if (hero) {
    const heroIO = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          // heroPassed = true when hero is above viewport
          const passed =
            !entry.isIntersecting && entry.boundingClientRect.bottom <= 0;
          if (passed !== heroPassed) {
            heroPassed = passed;
            updateVisibility();
          }
        }
      },
      { threshold: 0 },
    );
    heroIO.observe(hero);
  }

  if (cta) {
    const ctaIO = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting !== ctaVisible) {
            ctaVisible = entry.isIntersecting;
            updateVisibility();
          }
        }
      },
      { threshold: 0 },
    );
    ctaIO.observe(cta);
  }
}

/* ------------------------------------------------------------------
 * Init
 * ------------------------------------------------------------------ */
function init() {
  initBanner();
  initFloating();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", init);
} else {
  init();
}
