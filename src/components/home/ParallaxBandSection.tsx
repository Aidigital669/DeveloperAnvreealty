"use client";

import { useEffect, useRef } from "react";
import { RevealLines, RevealFade } from "@/components/ui/RevealText";

function clamp(v: number, min = 0, max = 1) {
  return Math.max(min, Math.min(max, v));
}

export function ParallaxBandSection() {
  const bandRef = useRef<HTMLElement>(null);
  const imgRef = useRef<HTMLDivElement>(null);
  const washRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const band = bandRef.current;
    const img = imgRef.current;
    const wash = washRef.current;
    if (!band || !img || !wash) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) {
      wash.style.opacity = "0";
      return;
    }

    let rafId = 0;
    const frame = () => {
      const rect = band.getBoundingClientRect();
      const vh = window.innerHeight;

      if (rect.bottom >= 0 && rect.top <= vh) {
        img.style.transform = `translate3d(0, ${rect.top * 0.05}px, 0)`;
        const washOp =
          0.55 * (1 - clamp((vh - rect.top) / (vh * 0.75)));
        wash.style.opacity = String(washOp);
      }

      rafId = requestAnimationFrame(frame);
    };

    rafId = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(rafId);
  }, []);

  return (
    <>
      <div className="h-[calc(14*var(--u))] bg-[#EDE7DA]" />
      <section
        id="band"
        ref={bandRef}
        className="relative h-[100dvh] overflow-hidden bg-[#1d1a1a]"
        style={{ clipPath: "inset(0)" }}
      >
        {/* Fixed Parallax Backdrop */}
        <div
          ref={imgRef}
          className="fixed inset-x-0 -top-[5vh] h-[110vh] bg-cover bg-[80%_50%] md:bg-[62%_50%] pointer-events-none"
          style={{
            backgroundImage: "url('/images/hero-architecture.jpg')",
          }}
        />

        {/* Directional Dark Shade */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "linear-gradient(90deg, rgba(10,9,9,0.52), rgba(10,9,9,0) 58%), linear-gradient(0deg, rgba(10,9,9,0.48), rgba(10,9,9,0) 48%)",
          }}
        />

        {/* Warm Sand Wash Overlay */}
        <div
          ref={washRef}
          className="absolute inset-0 bg-[#EDE7DA] pointer-events-none opacity-55"
        />

        {/* Mobile stacked layout + Desktop positioned layout */}
        <div className="absolute inset-x-[6vw] bottom-[7vh] flex flex-col gap-5 z-10 md:contents">
          {/* Monumental Headline */}
          <div className="md:absolute md:left-[calc(100*var(--u))] md:bottom-[calc(80*var(--u))] md:z-10">
            <RevealLines
              lines={["ANV REEALTY", "Built for Lasting Value"]}
              className="font-editorial font-medium text-[clamp(32px,9vw,48px)] md:text-[max(38px,calc(84*var(--u)))] leading-[1.02] md:leading-[0.98] tracking-[-0.03em] uppercase text-[#F2EEE8]"
            />
          </div>

          {/* Right Stat */}
          <RevealFade
            delay={0.15}
            className="md:absolute md:right-[calc(100*var(--u))] md:bottom-[calc(86*var(--u))] md:text-right md:z-10 text-[#F2EEE8]"
          >
            <b className="block font-medium text-[22px] sm:text-[26px] md:text-[calc(40*var(--u))] leading-none tabular-nums-clean">
              Pune â€¢ Maharashtra
            </b>
            <span className="block mt-2 text-[10.5px] uppercase tracking-[0.26em] opacity-75">
              Integrated Development &amp; Investment
            </span>
          </RevealFade>
        </div>
      </section>
    </>
  );
}
