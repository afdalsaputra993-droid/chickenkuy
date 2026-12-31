// About section — GSAP reveal on scroll, respects reduced motion.
import { gsap } from "gsap/gsap-core";
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);

// gsap.to("#tentang [data-left]", {
//   x: -80,
//   opacity: 0,
//   ease: "none",
//   scrollTrigger: {
//     trigger: "#tentang",
//     start: "top top",
//     end: "bottom top",
//     scrub: 1,
//   },
// });
// gsap.from("#tentang [data-left]", {
//   x: -80,
//   opacity: 0,
//   ease: "none",
//   scrollTrigger: {
//     trigger: "#tentang [data-left]",
//     start: "top 100%",
//     end: "75% 100%",
//     scrub: 1,
//   },
// });
// gsap.from("#tentang [data-right]", {
//   x: 80,
//   opacity: 0,
//   ease: "none",
//   scrollTrigger: {
//     trigger: "#tentang [data-right]",
//     start: "top 100%",
//     end: "75% 100%",
//     scrub: 1,
//   },
// });

// gsap.utils.toArray("#tentang [data-text]").forEach((text) => {
//   gsap.from(text, {
//     y: 80,
//     opacity: 0,
//     ease: "none",
//     scrollTrigger: {
//       trigger: text,
//       start: "top 100%",
//       end: "75% 100%",
//       scrub: 1,
//     },
//   });
// });
