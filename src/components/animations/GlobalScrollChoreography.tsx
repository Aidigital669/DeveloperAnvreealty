"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function GlobalScrollChoreography() {
  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      // Directional single-element entrances
      gsap.utils.toArray<HTMLElement>("[data-anim='from-left']").forEach((el) => {
        gsap.from(el, {
          x: -64,
          opacity: 0,
          duration: 0.9,
          ease: "power3.out",
          clearProps: "transform",
          scrollTrigger: {
            trigger: el,
            start: "top 82%",
            once: true,
          },
        });
      });

      gsap.utils.toArray<HTMLElement>("[data-anim='from-right']").forEach((el) => {
        gsap.from(el, {
          x: 64,
          opacity: 0,
          duration: 0.9,
          ease: "power3.out",
          clearProps: "transform",
          scrollTrigger: {
            trigger: el,
            start: "top 82%",
            once: true,
          },
        });
      });

      gsap.utils.toArray<HTMLElement>("[data-anim='from-up']").forEach((el) => {
        gsap.from(el, {
          y: -48,
          opacity: 0,
          duration: 0.85,
          ease: "power3.out",
          clearProps: "transform",
          scrollTrigger: {
            trigger: el,
            start: "top 84%",
            once: true,
          },
        });
      });

      gsap.utils.toArray<HTMLElement>("[data-anim='from-down']").forEach((el) => {
        gsap.from(el, {
          y: 56,
          opacity: 0,
          duration: 0.85,
          ease: "power3.out",
          clearProps: "transform",
          scrollTrigger: {
            trigger: el,
            start: "top 84%",
            once: true,
          },
        });
      });

      // Architectural image curtain + scale reveal
      gsap.utils
        .toArray<HTMLElement>("[data-anim='image-reveal']")
        .forEach((el) => {
          gsap.fromTo(
            el,
            { clipPath: "inset(14% 0% 14% 0%)", scale: 1.07, opacity: 0.2 },
            {
              clipPath: "inset(0% 0% 0% 0%)",
              scale: 1,
              opacity: 1,
              duration: 1.05,
              ease: "power3.out",
              clearProps: "transform,clipPath",
              scrollTrigger: {
                trigger: el,
                start: "top 82%",
                once: true,
              },
            }
          );
        });

      // Staggered grids: items enter from alternating left/right/bottom
      gsap.utils
        .toArray<HTMLElement>("[data-anim='stagger-grid']")
        .forEach((grid) => {
          const items = Array.from(grid.children) as HTMLElement[];
          if (items.length === 0) return;

          items.forEach((item, idx) => {
            const xOffset = idx % 2 === 0 ? -28 : 28;
            gsap.from(item, {
              x: xOffset,
              y: 36,
              opacity: 0,
              duration: 0.75,
              delay: (idx % 4) * 0.07,
              ease: "power3.out",
              clearProps: "transform",
              scrollTrigger: {
                trigger: grid,
                start: "top 82%",
                once: true,
              },
            });
          });
        });
    });

    return () => ctx.revert();
  }, []);

  return null;
}
