// Location section — highlight today, copy-address button, GSAP reveal.
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MotionPathPlugin } from "gsap/MotionPathPlugin";
gsap.registerPlugin(ScrollTrigger, MotionPathPlugin);
import { hoursConfig, locationInfo } from "@/data/location.js";
import { getTodayName } from "@/utils/hours.js";

/* ------------------------------------------------------------------
 * 1) Highlight today's row (table mode only)
 * ------------------------------------------------------------------ */
function highlightToday() {
  if (hoursConfig.mode !== "table") return;
  const today = getTodayName(hoursConfig.timezone);
  const table = document.querySelector(".location-hours");
  if (!table) return;

  const rows = table.querySelectorAll("tr[data-day]");
  const row = Array.from(rows).find((r) => r.dataset.day === today);
  if (!row) return; // not found — ignore silently

  row.classList.add("is-today");
  row.setAttribute("aria-current", "date");

  // Append small visual "Hari ini" badge next to the day name
  const th = row.querySelector("th");
  if (th && !th.querySelector(".location-today-badge")) {
    const badge = document.createElement("span");
    badge.className = "location-today-badge";
    badge.setAttribute("aria-hidden", "true"); // aria-current already conveys meaning
    badge.textContent = "Hari ini";
    th.appendChild(badge);
  }
}

/* ------------------------------------------------------------------
 * 2) Copy-address button
 * ------------------------------------------------------------------ */
function initCopyAddress() {
  const btn = document.querySelector("[data-copy-address]");
  if (!btn) return;

  const label = btn.querySelector("[data-copy-label]");
  const icon = btn.querySelector("[data-copy-icon]");
  const status = document.querySelector("[data-copy-status]");
  const address = btn.dataset.address || "";

  let timer = null;

  async function copyText(text) {
    // Modern API (secure context required)
    if (navigator.clipboard && window.isSecureContext) {
      try {
        await navigator.clipboard.writeText(text);
        return true;
      } catch {
        // fall through to execCommand fallback
      }
    }
    // Fallback: hidden textarea + execCommand
    try {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.setAttribute("readonly", "");
      ta.style.position = "absolute";
      ta.style.left = "-9999px";
      document.body.appendChild(ta);
      ta.select();
      const ok = document.execCommand("copy");
      document.body.removeChild(ta);
      return ok;
    } catch {
      return false;
    }
  }

  const setLabel = (t) => {
    if (label) label.textContent = t;
  };
  const setIcon = (c) => {
    if (icon) icon.className = c;
  };
  const setStatus = (t) => {
    if (status) status.textContent = t;
  };

  btn.addEventListener("click", async () => {
    const ok = await copyText(address);

    if (ok) {
      setLabel("Tersalin");
      setIcon("bi bi-clipboard-check");
      setStatus("Alamat tersalin");
      // Do NOT overwrite an existing timer — prevents stacking if user re-clicks fast
      if (!timer) {
        timer = setTimeout(() => {
          setLabel("Salin alamat");
          setIcon("bi bi-clipboard");
          setStatus("");
          timer = null;
        }, 2000);
      }
    } else {
      setStatus("Gagal menyalin, silakan salin manual");
      if (!timer) {
        timer = setTimeout(() => {
          setStatus("");
          timer = null;
        }, 3000);
      }
    }
  });
}

/* ------------------------------------------------------------------
 * 3) GSAP reveal on scroll — respects prefers-reduced-motion
 * ------------------------------------------------------------------ */

const tl = gsap.timeline({
  defaults: {
    y: 50,
    opacity: 0,
    duration: 0.8,
    ease: "power3.out",
  },
  scrollTrigger: {
    trigger: "#lokasi [data-eyebrow]",
    start: "top 75%",
  },
});

tl.from("#lokasi [data-eyebrow]", {
  delay: 0.1,
})
  .from("#lokasi [data-title]", {}, "-=0.4")
  .from("#lokasi [data-text]", {}, "-=0.2");

gsap.from("#lokasi [data-loc-animate]", {
  y: 50,
  opacity: 0,
  duration: 0.8,
  stagger: 0.3,
  ease: "power3.out",
  scrollTrigger: {
    trigger: "#lokasi [data-loc-animate]",
    start: "top 75%",
  },
});

const tlText = gsap.timeline({
  defaults: {
    y: 50,
    opacity: 0,
    duration: 0.8,
    ease: "power3.out",
  },
  scrollTrigger: {
    trigger: "#lokasi .location-info",
    start: "top 75%",
  },
});

tlText
  .from("#lokasi [data-address]", {
    delay: 0.1,
  })
  .from("#lokasi [data-landmark]", {}, "-=0.3")
  .from("#lokasi [data-cta]", {}, "-=0.2")
  .from("#lokasi [data-time]", {}, "-=0.1");

/* ------------------------------------------------------------------
 * Init
 * ------------------------------------------------------------------ */
function init() {
  highlightToday();
  initCopyAddress();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", init);
} else {
  init();
}

gsap.to("#lokasi .ayam", {
  motionPath: {
    path: "#lokasi #garisAyam",
    align: "#lokasi #garisAyam",
    alignOrigin: [0.5, 0.5],
    autoRotate: true,
  },
  duration: 10,
  ease: "none",
  repeat: -1,
});
