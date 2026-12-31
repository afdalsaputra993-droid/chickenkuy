// Gallery carousel — one gsap.ticker, pointer drag, inertia, modal.
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);
import Modal from "bootstrap/js/dist/modal";
import { galleryConfig } from "@/data/gallery.js";

const { speed, direction, dragThreshold } = galleryConfig;
const BASE_VELOCITY = direction === "right" ? speed : -speed;
const INERTIA_DURATION = 0.6;

export function initGallery() {
  const viewport = document.querySelector("[data-gallery]");
  const track = viewport?.querySelector("[data-gallery-track]");
  if (!viewport || !track) return;

  let sets = Array.from(track.querySelectorAll("[data-gallery-set]"));
  if (sets.length < 2) return;

  const setX = gsap.quickSetter(track, "x", "px");
  const reducedMQ = window.matchMedia("(prefers-reduced-motion: reduce)");
  let isReduced = reducedMQ.matches;

  // --- Modal ---
  const modalEl = document.getElementById("galleryModal");
  if (modalEl) document.body.appendChild(modalEl);
  const modalImg = modalEl?.querySelector("[data-gallery-modal-img]");
  const modalCaption = modalEl?.querySelector("[data-gallery-modal-caption]");
  const modal = modalEl ? new Modal(modalEl) : null;
  let lastFocusedCard = null;
  let suppressFocusPauseOnce = false;
  let isModalOpen = false;

  function openModal(card) {
    if (!modal || !modalImg || !modalCaption) return;
    lastFocusedCard = card;
    modalImg.src = card.dataset.full || "";
    modalImg.alt = card.dataset.alt || "";
    modalCaption.textContent = card.dataset.caption || "";
    isModalOpen = true;
    modal.show();
  }

  gsap.from(".gallery-card", {
    y: 50,
    opacity: 0,
    duration: 2,
    stagger: 0.1,
    scrollTrigger: {
      trigger: "#galeri",
      start: "top 75%",
    },
  });

  gsap.from("#galeri .text-kolom", {
    y: 50,
    opacity: 0,
    duration: 0.8,
    stagger: 0.2,
    scrollTrigger: {
      trigger: "#galeri",
      start: "top 75%",
    },
  });

  // --- State ---
  let x = 0;
  let loopWidth = 0;
  let velocity = BASE_VELOCITY;
  let isDragging = false;
  let pointerId = null;
  let startPointerX = 0;
  let lastPointerX = 0;
  let lastPointerTime = 0;
  let didDrag = false;
  let inertiaActive = false;
  let inertiaElapsed = 0;
  let inertiaStartV = 0;
  let isTabVisible = !document.hidden;
  let isSectionVisible = true;
  let isFocusPaused = false;
  let lastTickTime = 0;

  function applyReducedMotion() {
    if (isReduced) {
      sets.forEach((s, i) => {
        if (i > 0) s.style.display = "none";
      });
      track.style.transform = "";
      viewport.classList.add("gallery-viewport--reduced");
    } else {
      sets.forEach((s) => {
        s.style.display = "";
      });
      viewport.classList.remove("gallery-viewport--reduced");
    }
  }

  function measure() {
    if (isReduced) return;
    loopWidth = sets[0].getBoundingClientRect().width;
    if (loopWidth <= 0) return;
    ensureCopies();
  }

  function ensureCopies() {
    const needed = Math.max(2, Math.ceil(viewport.clientWidth / loopWidth) + 1);
    let all = Array.from(track.querySelectorAll("[data-gallery-set]"));
    while (all.length < needed) {
      const clone = sets[0].cloneNode(true);
      clone.setAttribute("aria-hidden", "true");
      clone.querySelectorAll("button").forEach((b) => {
        b.tabIndex = -1;
      });
      track.appendChild(clone);
      all.push(clone);
    }
    sets = all;
  }

  function tick(time) {
    if (!lastTickTime) {
      lastTickTime = time;
      return;
    }
    const dt = Math.min(0.05, time - lastTickTime);
    lastTickTime = time;

    if (
      isReduced ||
      isDragging ||
      isModalOpen ||
      isFocusPaused ||
      !isTabVisible ||
      !isSectionVisible ||
      loopWidth <= 0
    )
      return;

    if (inertiaActive) {
      inertiaElapsed += dt;
      const t = Math.min(1, inertiaElapsed / INERTIA_DURATION);
      const eased = 1 - Math.pow(1 - t, 3);
      velocity = inertiaStartV + (BASE_VELOCITY - inertiaStartV) * eased;
      if (t >= 1) inertiaActive = false;
    } else {
      velocity = BASE_VELOCITY;
    }

    x = gsap.utils.wrap(-loopWidth, 0, x + velocity * dt);
    setX(x);
  }

  function onPointerDown(e) {
    if (isReduced) return;
    if (e.pointerType === "mouse" && e.button !== 0) return;
    isDragging = true;
    pointerId = e.pointerId;
    startPointerX = e.clientX;
    lastPointerX = e.clientX;
    lastPointerTime = performance.now();
    didDrag = false;
    inertiaActive = false;
    viewport.classList.add("gallery-viewport--dragging");
    try {
      viewport.setPointerCapture(pointerId);
    } catch {}
  }

  function onPointerMove(e) {
    if (!isDragging || e.pointerId !== pointerId) return;
    const dx = e.clientX - lastPointerX;
    lastPointerX = e.clientX;
    lastPointerTime = performance.now();
    x = gsap.utils.wrap(-loopWidth, 0, x + dx);
    setX(x);
  }

  function onPointerUp(e) {
    if (!isDragging || e.pointerId !== pointerId) return;
    isDragging = false;
    pointerId = null;
    viewport.classList.remove("gallery-viewport--dragging");
    try {
      viewport.releasePointerCapture(e.pointerId);
    } catch {}

    const totalDx = Math.abs(e.clientX - startPointerX);
    didDrag = totalDx > dragThreshold;

    const dt = Math.max(1, performance.now() - lastPointerTime) / 1000;
    const releaseV = (e.clientX - startPointerX) / Math.max(dt, 0.1);
    if (didDrag && Math.abs(releaseV) > 40) {
      inertiaActive = true;
      inertiaElapsed = 0;
      inertiaStartV = Math.max(-400, Math.min(400, releaseV));
    }
  }

  function onClickCapture(e) {
    if (didDrag) {
      didDrag = false;
      return;
    }
    const card = document
      .elementFromPoint(e.clientX, e.clientY)
      ?.closest(".gallery-card");
    if (!card) return;
    e.preventDefault();
    openModal(card);
  }

  function ensureCardVisible(card) {
    const cr = card.getBoundingClientRect();
    const vr = viewport.getBoundingClientRect();
    let delta = 0;
    if (cr.left < vr.left) delta = vr.left - cr.left;
    else if (cr.right > vr.right) delta = -(cr.right - vr.right);
    if (delta !== 0) {
      x = gsap.utils.wrap(-loopWidth, 0, x + delta);
      setX(x);
    }
  }

  modalEl?.addEventListener("hidden.bs.modal", () => {
    isModalOpen = false;
    if (lastFocusedCard) {
      suppressFocusPauseOnce = true;
      lastFocusedCard.focus({ preventScroll: true });
      ensureCardVisible(lastFocusedCard);
      lastFocusedCard = null;
    }
  });

  const io = new IntersectionObserver(([entry]) => {
    isSectionVisible = !!entry?.isIntersecting;
  });
  io.observe(viewport);

  document.addEventListener("visibilitychange", () => {
    isTabVisible = !document.hidden;
    lastTickTime = 0;
  });

  viewport.addEventListener("focusin", (e) => {
    if (suppressFocusPauseOnce) {
      suppressFocusPauseOnce = false;
      return;
    }
    isFocusPaused = true;
    const card = e.target.closest?.(".gallery-card");
    if (card) ensureCardVisible(card);
  });
  viewport.addEventListener("focusout", (e) => {
    if (!viewport.contains(e.relatedTarget)) isFocusPaused = false;
  });

  reducedMQ.addEventListener("change", () => {
    isReduced = reducedMQ.matches;
    applyReducedMotion();
    measure();
  });

  viewport.addEventListener("pointerdown", onPointerDown);
  viewport.addEventListener("pointermove", onPointerMove);
  viewport.addEventListener("pointerup", onPointerUp);
  viewport.addEventListener("pointercancel", onPointerUp);
  viewport.addEventListener("click", onClickCapture, true);

  viewport.querySelectorAll("img").forEach((img) => {
    img.setAttribute("draggable", "false");
    img.addEventListener("dragstart", (e) => e.preventDefault());
  });

  const ro = new ResizeObserver(() => measure());
  ro.observe(viewport);
  ro.observe(sets[0]);

  applyReducedMotion();
  measure();
  gsap.ticker.add(tick);
}

initGallery();
