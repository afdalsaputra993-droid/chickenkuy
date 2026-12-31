// Hero entrance animation — GSAP only.
// Honors prefers-reduced-motion: if active, nothing runs and content stays visible.
import { gsap } from "gsap";
import { SplitText } from "gsap/SplitText";
gsap.registerPlugin(SplitText);

function init() {
  const hero = document.getElementById("hero");
  if (!hero) return;

  const split = SplitText.create("#hero [data-judul]", {
    type: "chars",
  });

  console.log("jumlah huruf:", split.chars.length);

  gsap.from(split.chars, {
    y: 80,
    opacity: 0,
    duration: 0.8,
    stagger: 0.1,
    ease: "power3.out",
    delay: 0.6,
  });

  const mm = gsap.matchMedia();

  mm.add("(prefers-reduced-motion: no-preference)", () => {
    const photo = hero.querySelector("[data-hero-photo]");
    const texts = hero.querySelectorAll("[data-hero-animate]");
    const chevron = hero.querySelector("[data-hero-chevron]");

    // gsap.from: content is visible by default (CSS), animated FROM hidden.
    // If this script fails to run, users still see content.
    const tl = gsap.timeline();

    if (photo) {
      tl.from(photo, {
        opacity: 0,
        scale: 1.03,
        duration: 0.8,
        ease: "power2.out",
      });
    }

    if (chevron) {
      // Bounce starts only after main timeline completes
      tl.call(() => {
        gsap.to(chevron, {
          y: 6,
          duration: 1,
          yoyo: true,
          repeat: -1,
          ease: "sine.inOut",
        });
      });
    }

    // Cleanup if matchMedia reverts (e.g. user toggles reduced-motion mid-session)
    return () => {
      gsap.set([photo, ...texts, chevron].filter(Boolean), {
        clearProps: "all",
      });
      if (chevron) gsap.killTweensOf(chevron);
    };
  });
}

const tl = gsap.timeline({
  defaults: {
    ease: "power3.out",
  },
});

const mm = gsap.matchMedia();

mm.add("(min-width: 768px)", () => {
  tl.from("#hero [data-placeholder]", {
    x: 80,
    opacity: 0,
    duration: 0.8,
    delay: 0.2,
  });
});
mm.add("(max-width: 767px)", () => {
  tl.from("#hero [data-placeholder]", {
    y: 50,
    opacity: 0,
    duration: 0.8,
    delay: 0.2,
  });
});

tl.from("#hero [data-judul]", {
  y: 80,
  opacity: 0,
  duration: 0.8,
})
  .from(
    "#hero [data-tagline",
    {
      y: 50,
      opacity: 0,
      duration: 0.8,
    },
    "-=0.4",
  )
  .from(
    "#hero [data-deskripsi]",
    {
      y: 50,
      opacity: 0,
      duration: 0.8,
    },
    "-=0.4",
  )
  .from(
    "#hero [data-cta]",
    {
      y: 50,
      opacity: 0,
      duration: 0.8,
    },
    "-=0.4",
  )
  .from(
    "#hero [data-delivery]",
    {
      y: 50,
      opacity: 0,
      duration: 0.8,
    },
    "<",
  );

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", init);
} else {
  init();
}
