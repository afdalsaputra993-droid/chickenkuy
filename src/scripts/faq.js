// FAQ section — load Bootstrap Collapse module + GSAP reveal.
// Load only the Collapse module (not the full Bootstrap bundle).
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MotionPathPlugin } from "gsap/MotionPathPlugin";
gsap.registerPlugin(ScrollTrigger, MotionPathPlugin);

gsap.to("#faq .ayam", {
  motionPath: {
    path: "#faq #garisAyam",
    align: "#faq #garisAyam",
    alignOrigin: [0.5, 0.5],
    autoRotate: true,
  },
  duration: 10,
  ease: "none",
  repeat: -1,
});

const tl = gsap.timeline({
  defaults: {
    y: 50,
    opacity: 0,
    duration: 0.8,
    ease: "power3.out",
  },
  scrollTrigger: {
    trigger: "#faq",
    start: "top 75%",
  },
});

tl.from("#faq [data-eyebrow]", {
  delay: 0.3,
})
  .from("#faq [data-title]", {}, "-=0.4")
  .from("#faq [data-text]", {}, "-=0.2");

gsap.from("#faq [data-faq]", {
  y: 50,
  opacity: 0,
  duration: 0.8,
  stagger: 0.3,
  ease: "power3.out",
  scrollTrigger: {
    trigger: "#faq [data-faq]",
    start: "top 85%",
  },
});

const tlKontak = gsap.timeline({
  defaults: {
    y: 50,
    opacity: 0,
    duration: 0.8,
    ease: "none",
  },
  scrollTrigger: {
    trigger: "#faq .faq-contact",
    start: "top 75%",
    end: "bottom 65%",
    scrub: 1,
  },
});

tlKontak
  .from("#faq [data-kontak-title]", {})
  .from("#faq [data-kontak-text]", {})
  .from("#faq [data-kontak-cta]", {});
