"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { LIFECYCLE_STAGES } from "@/lib/data";
import { RevealLines, RevealFade } from "@/components/ui/RevealText";

const STAGE_IMAGES = [
  {
    src: "/images/project-plotting.jpg",
    caption1: "STAGE 01 â€¢ ACQUIRE",
    caption2: "Land Sourcing & Diligence",
  },
  {
    src: "/images/investor-corridor.jpg",
    caption1: "STAGE 02 â€¢ INVEST",
    caption2: "Structured Capital Deployment",
  },
  {
    src: "/images/hero-architecture.jpg",
    caption1: "STAGE 03 â€¢ DEVELOP",
    caption2: "Engineering & Construction",
  },
  {
    src: "/images/project-commercial.jpg",
    caption1: "STAGE 04 â€¢ AGGREGATE",
    caption2: "Bulk & Barter Inventory",
  },
  {
    src: "/images/about-architecture.jpg",
    caption1: "STAGE 05 â€¢ MONETISE",
    caption2: "Value Realisation & Exit",
  },
];

export function LifecycleSection() {
  const stageRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [activeStage, setActiveStage] = useState(0);
  const [wipeLayers, setWipeLayers] = useState<
    { id: number; stageIdx: number; go: boolean }[]
  >([{ id: 0, stageIdx: 0, go: true }]);
  const activeRef = useRef(0);
  const layerCounter = useRef(1);

  useEffect(() => {
    let rafId = 0;

    const tick = () => {
      const vh = window.innerHeight;
      const small = window.innerWidth <= 820 || vh > window.innerWidth;
      const refY = small ? vh * 0.7 : vh * 0.5;

      let bestIdx = activeRef.current;
      let bestDist = Infinity;

      stageRefs.current.forEach((el, idx) => {
        if (!el) return;
        const r = el.getBoundingClientRect();
        const center = r.top + r.height / 2;
        const dist = Math.abs(center - refY);
        if (dist < bestDist) {
          bestDist = dist;
          bestIdx = idx;
        }
      });

      if (bestIdx !== activeRef.current) {
        activeRef.current = bestIdx;
        setActiveStage(bestIdx);

        const newId = layerCounter.current++;
        setWipeLayers((prev) => [
          ...prev.slice(-2),
          { id: newId, stageIdx: bestIdx, go: false },
        ]);

        requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            setWipeLayers((prev) =>
              prev.map((l) => (l.id === newId ? { ...l, go: true } : l))
            );
          });
        });

        window.setTimeout(() => {
          setWipeLayers((prev) => prev.filter((l) => l.id === newId));
        }, 460);
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, []);

  const activeMedia = STAGE_IMAGES[activeStage] || STAGE_IMAGES[0];

  return (
    <section
      id="process"
      className="bg-[#1E4D42] text-[#F8F5EF] border-t border-[#F2EEE8]/10"
    >
      {/* Intro Row */}
      <div className="max-w-[1440px] mx-auto px-5 sm:px-6 lg:px-12 pt-16 pb-6 lg:pt-28 lg:pb-10 flex flex-col lg:flex-row lg:items-end justify-between gap-6 lg:gap-8">
        <div>
          <p className="text-xs uppercase tracking-[0.24em] text-[#B9974F] mb-4">
            Integrated Operating Model
          </p>
          <RevealLines
            lines={[
              "Value Creation Across",
              <>
                <span className="text-[#F8F5EF]/55">the </span>
                <span className="text-[#B9974F]">Real Estate Lifecycle.</span>
              </>,
            ]}
            className="font-editorial text-4xl sm:text-5xl lg:text-6xl text-white leading-[1.06] tracking-[-0.02em]"
          />
        </div>
        <RevealFade delay={0.1}>
          <p className="text-sm text-[#D8D2C6]/75 max-w-sm leading-relaxed">
            ACQUIRE â†’ INVEST â†’ DEVELOP â†’ AGGREGATE â†’ MONETISE. Every stage is
            governed under one integrated enterprise.
          </p>
        </RevealFade>
      </div>

      {/* 2-Column Sticky Clip-Path Wipe Grid */}
      <div className="max-w-[1440px] mx-auto px-5 sm:px-6 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 pb-16 lg:pb-24">
        {/* Left: 5 Scrolling Stages */}
        <div className="lg:col-span-5 order-2 lg:order-1">
          {LIFECYCLE_STAGES.map((item, idx) => (
            <div
              key={item.code}
              ref={(el) => {
                stageRefs.current[idx] = el;
              }}
              className="min-h-0 py-8 lg:min-h-[82vh] lg:py-12 flex flex-col justify-center max-w-full lg:max-w-md border-b border-[#D8D2C6]/10 last:border-b-0 lg:border-b-0"
            >
              <div className="flex items-center gap-3 mb-5">
                <span className="bg-[#B9974F] text-[#1E4D42] text-xs font-semibold px-2 py-1 rounded-[3px] tabular-nums-clean">
                  {item.code}
                </span>
                <span className="text-xs uppercase tracking-[0.24em] text-[#D8D2C6]/70">
                  Stage / {item.stage}
                </span>
              </div>

              <h3 className="font-editorial text-3xl sm:text-4xl lg:text-[42px] text-white leading-[1.08] mb-5">
                {item.title}
              </h3>

              <p className="text-sm lg:text-[15px] text-[#D8D2C6]/80 leading-relaxed mb-6">
                {item.description}
              </p>

              <div className="flex items-center gap-3 text-[11px] uppercase tracking-[0.22em] text-[#D8D2C6]/75">
                <span className="w-6 h-px bg-[#B9974F]" />
                <span>{item.stage} Governance</span>
              </div>
            </div>
          ))}
        </div>

        {/* Right: Sticky Photo Card with Right-to-Left Clip-Path Wipe */}
        <div className="lg:col-span-7 order-1 lg:order-2">
          <div className="sticky top-20 lg:top-[calc(50vh-min(30vh,19vw))] h-[30vh] sm:h-[36vh] lg:h-[min(60vh,38vw)] rounded-[14px] overflow-hidden border border-[#D8D2C6]/20 bg-[#15120F]">
            {wipeLayers.map((layer) => {
              const media = STAGE_IMAGES[layer.stageIdx] || STAGE_IMAGES[0];
              return (
                <div
                  key={layer.id}
                  className={`absolute inset-0 wipe-layer ${
                    layer.go ? "go" : ""
                  }`}
                >
                  <Image
                    src={media.src}
                    alt={media.caption2}
                    fill
                    sizes="(max-width: 1024px) 100vw, 55vw"
                    className="object-cover"
                  />
                </div>
              );
            })}

            {/* Caption Chip */}
            <div className="absolute bottom-4 left-4 z-10 bg-[#15120F]/85 backdrop-blur-sm px-4 py-2.5 rounded-lg border border-[#D8D2C6]/15">
              <p className="text-[10px] uppercase tracking-[0.24em] text-[#B9974F]">
                {activeMedia.caption1}
              </p>
              <p className="text-xs uppercase tracking-[0.18em] text-[#F2EEE8] mt-0.5">
                {activeMedia.caption2}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
