// How-To-Order section — GSAP reveal on scroll, respects reduced motion.
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MotionPathPlugin } from "gsap/MotionPathPlugin";
gsap.registerPlugin(ScrollTrigger, MotionPathPlugin);

gsap.from("#cara-pesan .text-kolom", {
  y: 50,
  opacity: 0,
  duration: 0.8,
  stagger: 0.2,
  scrollTrigger: {
    trigger: "#cara-pesan",
    start: "top 75%",
  },
});

const mm = gsap.matchMedia();

mm.add("(min-width: 1024px)", () => {
  gsap.from("#cara-pesan [data-howto-animate]", {
    y: 50,
    opacity: 0,
    duration: 0.8,
    stagger: 0.3,
    ease: "power3.out",
    scrollTrigger: {
      trigger: "#cara-pesan [data-howto-animate]",
      start: "top 75%",
      once: true,
    },
  });
});

mm.add("(max-width: 1024px)", () => {
  gsap.utils.toArray("#cara-pesan [data-howto-animate]").forEach((card) => {
    gsap.from(card, {
      y: 50,
      opacity: 0,
      duration: 0.8,
      stagger: 0.4,
      scrollTrigger: {
        trigger: card,
        start: "top 85%",
      },
    });
  });
});

gsap.to("#cara-pesan .ayam", {
  motionPath: {
    path: "#cara-pesan #garisAyam",
    align: "#cara-pesan #garisAyam",
    alignOrigin: [0.5, 0.5],
    autoRotate: true,
  },
  duration: 10,
  ease: "none",
  repeat: -1,
});
