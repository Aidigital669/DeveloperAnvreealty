"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Check } from "lucide-react";
import {
  BUSINESS_VERTICALS,
  VIRAJ_PROJECTS_CREDENTIALS,
} from "@/lib/data";
import { RevealLines } from "@/components/ui/RevealText";

// Lightweight lazy-loaded Three.js ambient architectural wireframe accent
const VerticalsThreeBackdrop = dynamic(
  async () => {
    const { Canvas, useFrame } = await import("@react-three/fiber");
    const THREE = await import("three");

    function ArchitecturalLattice() {
      const groupRef = useRef<any>(null);
      useFrame((state) => {
        if (!groupRef.current) return;
        const t = state.clock.getElapsedTime();
        groupRef.current.rotation.y = t * 0.06;
        groupRef.current.rotation.x = Math.sin(t * 0.1) * 0.06;
      });

      return (
        <group ref={groupRef} position={[2.6, 0.1, 0]}>
          <mesh>
            <boxGeometry args={[2.4, 3.6, 2.4]} />
            <meshBasicMaterial
              color="#B9974F"
              wireframe
              transparent
              opacity={0.12}
            />
          </mesh>
        </group>
      );
    }

    return function Backdrop() {
      return (
        <div
          className="pointer-events-none absolute inset-0 opacity-70 hidden lg:block"
          aria-hidden="true"
        >
          <Canvas
            dpr={[1, 1.5]}
            camera={{ position: [0, 0, 6.2], fov: 38 }}
            gl={{ alpha: true, antialias: true }}
            onCreated={({ gl }) => gl.setClearColor(new THREE.Color(0x000000), 0)}
          >
            <ArchitecturalLattice />
          </Canvas>
        </div>
      );
    };
  },
  { ssr: false }
);

export function BusinessVerticalsSection() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [showThree, setShowThree] = useState(false);
  const rowRefs = useRef<(HTMLDivElement | null)[]>([]);
  const activeIdxRef = useRef(0);
  const isHoveringRef = useRef(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (!prefersReduced) {
      setShowThree(true);
    }

    let rafId = 0;
    const onScrollTick = () => {
      if (!isHoveringRef.current) {
        const vh = window.innerHeight;
        const targetY = vh * 0.45;
        let bestIdx = activeIdxRef.current;
        let bestDist = Infinity;

        rowRefs.current.forEach((el, idx) => {
          if (!el) return;
          const r = el.getBoundingClientRect();
          if (r.bottom < 0 || r.top > vh) return;
          const center = r.top + r.height / 2;
          const dist = Math.abs(center - targetY);
          if (dist < bestDist) {
            bestDist = dist;
            bestIdx = idx;
          }
        });

        if (bestIdx !== activeIdxRef.current) {
          activeIdxRef.current = bestIdx;
          setActiveIdx(bestIdx);
        }
      }
      rafId = requestAnimationFrame(onScrollTick);
    };

    rafId = requestAnimationFrame(onScrollTick);
    return () => cancelAnimationFrame(rafId);
  }, []);

  const active = BUSINESS_VERTICALS[activeIdx] || BUSINESS_VERTICALS[0];

  return (
    <section
      id="capabilities"
      className="relative py-16 sm:py-24 lg:py-32 bg-[#F8F5EF] overflow-x-clip"
    >
      {showThree && <VerticalsThreeBackdrop />}

      <div className="relative z-10 max-w-[1440px] mx-auto px-5 sm:px-6 lg:px-12">
        {/* Header Row */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 lg:mb-14 border-b border-[#D8D2C6] pb-8">
          <div className="max-w-2xl space-y-4">
            <RevealLines
              lines={["Business Verticals"]}
              className="font-editorial text-4xl lg:text-5xl text-[#1E4D42] leading-[1.08]"
            />
            <p className="text-sm sm:text-base text-[#292D2B]/85 leading-relaxed max-w-xl">
              ANV REEALTY participates across the complete real estate
              lifecycleâ€”from land acquisition and strategic investment to
              development, construction governance, inventory aggregation, and
              asset monetisation across our core business verticals.
            </p>
          </div>
        </div>

        {/* Editorial Split Showcase (Interactive Index + Animated Visual Frame) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
          {/* Left: Numbered Architectural Index */}
          <div
            className="lg:col-span-6 divide-y divide-[#D8D2C6] border-b border-[#D8D2C6]"
            onMouseEnter={() => {
              isHoveringRef.current = true;
            }}
            onMouseLeave={() => {
              isHoveringRef.current = false;
            }}
          >
            {BUSINESS_VERTICALS.map((vertical, idx) => {
              const isActive = idx === activeIdx;
              return (
                <div
                  key={vertical.slug}
                  ref={(el) => {
                    rowRefs.current[idx] = el;
                  }}
                  onMouseEnter={() => {
                    activeIdxRef.current = idx;
                    setActiveIdx(idx);
                  }}
                  onClick={() => {
                    activeIdxRef.current = idx;
                    setActiveIdx(idx);
                  }}
                  className="py-7 cursor-pointer group"
                >
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex items-baseline gap-5">
                      <span
                        className={`text-xs font-semibold tracking-[0.2em] tabular-nums-clean transition-colors ${
                          isActive ? "text-[#B9974F]" : "text-[#5C6460]"
                        }`}
                      >
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <h3
                        className={`font-editorial text-2xl sm:text-3xl transition-all duration-300 ${
                          isActive
                            ? "text-[#1E4D42] translate-x-2"
                            : "text-[#292D2B]/70 group-hover:text-[#1E4D42]"
                        }`}
                      >
                        {vertical.title}
                      </h3>
                    </div>

                    <span
                      aria-hidden="true"
                      className={`p-2 transition-all duration-300 ${
                        isActive
                          ? "text-[#B9974F] translate-x-0 opacity-100"
                          : "text-[#5C6460] opacity-40 group-hover:opacity-85"
                      }`}
                    >
                      <ArrowRight className="w-4 h-4" />
                    </span>
                  </div>

                  {/* Smooth Accordion Detail on Active Row */}
                  <AnimatePresence initial={false}>
                    {isActive && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.32, ease: [0.2, 0.8, 0.2, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="pl-10 pt-3 pr-6 space-y-2.5">
                          <p className="text-[11px] uppercase tracking-[0.18em] text-[#B9974F]">
                            {vertical.subtitle}
                          </p>
                          <p className="text-sm text-[#5C6460] leading-relaxed">
                            {vertical.description}
                          </p>
                          <Link
                            href="#contact"
                            onClick={(e) => e.stopPropagation()}
                            className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#1E4D42] hover:text-[#B9974F] pt-1 transition-colors"
                          >
                            <span>Enquire Now</span>
                            <ArrowRight className="w-3.5 h-3.5" />
                          </Link>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

          {/* Right: Sticky Blurred Photo Frame with Centered Overlaid Inner Details */}
          <div className="lg:col-span-6">
            <div className="lg:sticky lg:top-24 relative min-h-[460px] sm:min-h-[520px] lg:min-h-[560px] w-full overflow-hidden bg-[#1E4D42] border border-[#D8D2C6] shadow-[0_30px_70px_-20px_rgba(23,33,30,0.28)] flex items-center justify-center">
              <AnimatePresence mode="wait">
                <motion.div
                  key={active.slug}
                  initial={{ opacity: 0, scale: 1.08 }}
                  animate={{ opacity: 1, scale: 1.04 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.5, ease: [0.2, 0.8, 0.2, 1] }}
                  className="absolute inset-0"
                >
                  <Image
                    src={active.imageUrl}
                    alt={active.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover blur-[5px] scale-105"
                  />
                  <div className="absolute inset-0 bg-[#1E4D42]/65" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1E4D42] via-[#1E4D42]/75 to-[#1E4D42]/45" />
                </motion.div>
              </AnimatePresence>

              {/* Overlaid Inner Page Details */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={active.slug}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.3, ease: [0.2, 0.8, 0.2, 1] }}
                  className={`relative z-10 w-full flex flex-col items-center text-center ${
                    active.slug === "construction-project-management"
                      ? "p-6 sm:p-8 lg:p-9 space-y-3.5"
                      : "p-8 sm:p-12 lg:p-14 space-y-6"
                  }`}
                >
                  {active.slug === "construction-project-management" ? (
                    <>
                      <div className="space-y-1.5 max-w-lg mx-auto">
                        <p className="text-[10.5px] uppercase tracking-[0.2em] text-[#B9974F]">
                          {VIRAJ_PROJECTS_CREDENTIALS.subheading}
                        </p>
                        <h4 className="font-editorial text-2xl sm:text-[28px] text-white leading-tight">
                          {VIRAJ_PROJECTS_CREDENTIALS.heading}
                        </h4>
                        <p className="text-xs text-[#D8D2C6]/85 leading-relaxed">
                          Management-level strategic association with{" "}
                          <strong className="text-white">Viraj Projects</strong>,
                          bringing civil contracting and large-scale execution
                          insight into development underwriting.
                        </p>
                      </div>

                      <div className="grid grid-cols-2 gap-2.5 w-full max-w-lg mx-auto">
                        <div className="border border-[#D8D2C6]/25 bg-[#1E4D42]/70 py-2 px-3 text-center">
                          <p className="font-editorial text-xl sm:text-2xl text-white tabular-nums-clean leading-none">
                            {VIRAJ_PROJECTS_CREDENTIALS.established}
                          </p>
                          <p className="text-[9.5px] uppercase tracking-[0.14em] text-[#D8D2C6]/75 mt-1">
                            Viraj Projects Est.
                          </p>
                        </div>
                        <div className="border border-[#D8D2C6]/25 bg-[#1E4D42]/70 py-2 px-3 text-center">
                          <p className="font-editorial text-xl sm:text-2xl text-white tabular-nums-clean leading-none">
                            75+
                          </p>
                          <p className="text-[9.5px] uppercase tracking-[0.14em] text-[#D8D2C6]/75 mt-1">
                            Projects Executed
                          </p>
                        </div>
                      </div>

                      <div className="w-full max-w-lg mx-auto divide-y divide-[#D8D2C6]/15 border-y border-[#D8D2C6]/15 text-left">
                        {VIRAJ_PROJECTS_CREDENTIALS.selectedExamples.map((ex) => (
                          <div
                            key={ex.name}
                            className="py-1.5 flex items-center justify-between gap-3"
                          >
                            <div className="min-w-0">
                              <p className="font-editorial text-sm sm:text-[15px] text-white leading-snug">
                                {ex.name}
                              </p>
                              <p className="text-[10.5px] text-[#D8D2C6]/70">
                                {ex.sector}
                              </p>
                            </div>
                            <span className="text-[9.5px] uppercase tracking-[0.1em] text-[#B9974F] border border-[#B9974F]/40 px-2 py-0.5 shrink-0">
                              {ex.location}
                            </span>
                          </div>
                        ))}
                      </div>

                      <p className="text-[10px] text-[#D8D2C6]/70 leading-relaxed max-w-lg mx-auto border-l-2 border-[#B9974F] pl-3 text-left">
                        {VIRAJ_PROJECTS_CREDENTIALS.disclaimer}
                      </p>
                    </>
                  ) : (
                    <>
                      <div className="space-y-3 max-w-lg mx-auto">
                        <h4 className="font-editorial text-3xl sm:text-4xl text-white leading-tight">
                          {active.title}
                        </h4>
                        <p className="text-sm text-[#D8D2C6]/85 leading-relaxed">
                          {active.description}
                        </p>
                      </div>

                      <ul className="space-y-2.5 border-t border-[#D8D2C6]/20 pt-5 w-full max-w-md mx-auto text-left">
                        {active.details.map((detail) => (
                          <li
                            key={detail}
                            className="flex items-start gap-2.5 text-xs sm:text-sm text-[#F8F5EF]/95"
                          >
                            <Check className="w-4 h-4 text-[#B9974F] shrink-0 mt-0.5" />
                            <span className="leading-snug">{detail}</span>
                          </li>
                        ))}
                      </ul>
                    </>
                  )}

                  <div className="pt-2">
                    <Link
                      href="#contact"
                      className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#B9974F] text-[#1E4D42] text-xs font-semibold uppercase tracking-[0.14em] hover:bg-[#A4843F] transition-colors"
                    >
                      Enquire About This Vertical
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
