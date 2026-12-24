"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { BUSINESS_VERTICALS } from "@/lib/data";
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
      className="relative py-16 sm:py-24 lg:py-32 bg-[#F5F2EA] overflow-x-clip"
    >
      {showThree && <VerticalsThreeBackdrop />}

      <div className="relative z-10 max-w-[1440px] mx-auto px-5 sm:px-6 lg:px-12">
        {/* Header Row */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 lg:mb-14 border-b border-[#D8D2C6] pb-8">
          <div className="max-w-2xl space-y-4">
            <p className="text-xs uppercase tracking-[0.24em] text-[#B9974F]">
              Institutional Perspective • Core Mandates
            </p>
            <RevealLines
              lines={[
                "Beyond Conventional",
                <span key="l2" className="text-[#77776E]">
                  Real Estate Development
                </span>,
              ]}
              className="font-editorial text-4xl lg:text-5xl text-[#17211E] leading-[1.08]"
            />
            <p className="text-sm sm:text-base text-[#242824]/85 leading-relaxed max-w-xl">
              ANV REEALTY participates across the complete real estate
              lifecycle—from land acquisition and strategic investment to
              development, construction governance, inventory aggregation, and
              asset monetisation across our core business verticals.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-6 shrink-0">
            <Link
              href="/about"
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#77776E] hover:text-[#17211E] transition-colors"
            >
              About ANV REEALTY
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/business"
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#17211E] hover:text-[#B9974F] transition-colors"
            >
              Explore All Business Verticals
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/partnerships"
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#77776E] hover:text-[#17211E] transition-colors"
            >
              Strategic Partnerships
              <ArrowRight className="w-4 h-4" />
            </Link>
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
                          isActive ? "text-[#B9974F]" : "text-[#77776E]"
                        }`}
                      >
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <h3
                        className={`font-editorial text-2xl sm:text-3xl transition-all duration-300 ${
                          isActive
                            ? "text-[#17211E] translate-x-2"
                            : "text-[#242824]/70 group-hover:text-[#17211E]"
                        }`}
                      >
                        {vertical.title}
                      </h3>
                    </div>

                    <Link
                      href={vertical.href}
                      aria-label={`Explore ${vertical.title}`}
                      className={`p-2 transition-all duration-300 ${
                        isActive
                          ? "text-[#B9974F] translate-x-0 opacity-100"
                          : "text-[#77776E] opacity-50 group-hover:opacity-100"
                      }`}
                    >
                      <ArrowUpRight className="w-5 h-5" />
                    </Link>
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
                        <div className="pl-10 pt-3 pr-6 space-y-3">
                          <p className="text-[11px] uppercase tracking-[0.18em] text-[#B9974F]">
                            {vertical.subtitle}
                          </p>
                          <p className="text-sm text-[#77776E] leading-relaxed">
                            {vertical.description}
                          </p>
                          <Link
                            href={vertical.href}
                            className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#17211E] hover:text-[#B9974F] pt-1"
                          >
                            <span>Explore Capability</span>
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

          {/* Right: Sticky Editorial Architectural Visual Frame */}
          <div className="lg:col-span-6">
            <div className="lg:sticky lg:top-28 relative h-[320px] sm:h-[440px] lg:h-[600px] w-full overflow-hidden bg-[#17211E] border border-[#D8D2C6] shadow-[0_30px_70px_-20px_rgba(23,33,30,0.28)]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={active.slug}
                  initial={{ opacity: 0, scale: 1.06 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.5, ease: [0.2, 0.8, 0.2, 1] }}
                  className="absolute inset-0"
                >
                  <Image
                    src={active.imageUrl}
                    alt={active.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#17211E]/90 via-[#17211E]/25 to-transparent" />
                </motion.div>
              </AnimatePresence>

              {/* Bottom Editorial Caption Plate */}
              <div className="absolute inset-x-0 bottom-0 p-7 sm:p-9 z-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <div>
                  <p className="text-[11px] uppercase tracking-[0.22em] text-[#B9974F] mb-2">
                    {String(activeIdx + 1).padStart(2, "0")} /{" "}
                    {BUSINESS_VERTICALS.length} • {active.subtitle}
                  </p>
                  <h4 className="font-editorial text-3xl sm:text-4xl text-white leading-tight">
                    {active.title}
                  </h4>
                </div>
                <Link
                  href={active.href}
                  className="inline-flex items-center gap-2 px-5 py-3 bg-[#B9974F] text-[#17211E] text-xs font-semibold uppercase tracking-[0.14em] hover:bg-[#cbb06e] transition-colors shrink-0 self-start sm:self-end"
                >
                  View Vertical
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
