"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { PROJECTS_PORTFOLIO } from "@/lib/data";
import { ChevronLeft, ChevronRight, ArrowUpRight } from "lucide-react";

const FEATURED_SLIDES = [
  PROJECTS_PORTFOLIO[0], // Shivay Residency
  PROJECTS_PORTFOLIO[1], // Lumina Towers
  PROJECTS_PORTFOLIO[3], // Codename D
  PROJECTS_PORTFOLIO[5], // Industrial & Logistics Park (Talegaon)
];

const GLYPHS = "!<>-_\\/[]{}=+*^?#ABCDEFGHIJKLMNOPQRSTUVWXYZ";

function clamp(v: number, min = 0, max = 1) {
  return Math.max(min, Math.min(max, v));
}

export function PinnedGallerySection() {
  const sectionRef = useRef<HTMLElement>(null);
  const slideRefs = useRef<(HTMLDivElement | null)[]>([]);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const txtRefs = useRef<(HTMLDivElement | null)[]>([]);
  const titleRefs = useRef<(HTMLHeadingElement | null)[]>([]);
  const progRef = useRef<HTMLDivElement>(null);
  const [activeIdx, setActiveIdx] = useState(0);
  const activeIdxRef = useRef(0);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let rafId = 0;
    let scrambleRaf = 0;

    function scrambleTitle(idx: number) {
      cancelAnimationFrame(scrambleRaf);
      const h3 = titleRefs.current[idx];
      const project = FEATURED_SLIDES[idx];
      if (!h3 || !project || prefersReduced) return;

      const target = project.name;
      const t0 = performance.now();
      const dur = 340;

      const tick = (now: number) => {
        const k = clamp((now - t0) / dur);
        let html = "";
        for (let n = 0; n < target.length; n++) {
          const ch = target[n];
          if (ch === " ") {
            html += " ";
            continue;
          }
          if (n / target.length < k * 1.15 - 0.1) {
            html += ch;
          } else {
            const g = GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
            html += `<span style="opacity:.55">${g}</span>`;
          }
        }
        h3.innerHTML = html;
        h3.style.textShadow =
          k < 1 ? `${(1 - k) * 3}px 0 rgba(242,238,232,0.35)` : "none";

        if (k < 1) {
          scrambleRaf = requestAnimationFrame(tick);
        } else {
          h3.textContent = target;
          h3.style.textShadow = "none";
        }
      };
      scrambleRaf = requestAnimationFrame(tick);
    }

    const frame = () => {
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const small = vw <= 820 || vh > vw;
      const pitch = small ? vw : vw * 0.8;
      const travel = pitch * (FEATURED_SLIDES.length - 1);
      const totalH = vh + (small ? travel * 1.1 : travel);

      if (Math.abs(section.offsetHeight - totalH) > 2) {
        section.style.height = `${Math.round(totalH)}px`;
      }

      const rect = section.getBoundingClientRect();
      const maxScroll = Math.max(1, totalH - vh);
      const p = clamp(-rect.top / maxScroll);
      const x = -p * travel;

      if (progRef.current) {
        progRef.current.style.width = `${p * 100}%`;
      }

      const rest = small ? vw / 2 : vw * 0.63;
      const persp = vw * 0.9;

      FEATURED_SLIDES.forEach((_, i) => {
        const slideEl = slideRefs.current[i];
        const cardEl = cardRefs.current[i];
        const txtEl = txtRefs.current[i];
        if (!slideEl || !cardEl || !txtEl) return;

        const slideX = i * pitch + x;
        slideEl.style.transform = `translate3d(${slideX}px, 0, 0)`;

        if (!prefersReduced) {
          const cardRect = cardEl.getBoundingClientRect();
          const cl = cardRect.left + cardRect.width / 2;
          const d = (cl - rest) / vw;
          const rot = clamp(d < 0 ? d * 120 : d * 70, -62, 32);
          cardEl.style.transformOrigin = d < 0 ? "100% 50%" : "0% 50%";
          cardEl.style.transform = `translateY(-50%) perspective(${persp}px) rotateY(${rot}deg)`;
        } else {
          cardEl.style.transform = "translateY(-50%)";
        }

        const txtOp = clamp(1 - (Math.abs(slideX) / pitch) * 1.1, 0.12, 1);
        txtEl.style.opacity = String(txtOp);
      });

      // Active slide detection while section straddles mid-screen
      if (rect.top <= vh * 0.5 && rect.bottom >= vh * 0.5) {
        const nextActive = Math.round(p * (FEATURED_SLIDES.length - 1));
        if (nextActive !== activeIdxRef.current) {
          activeIdxRef.current = nextActive;
          setActiveIdx(nextActive);
          scrambleTitle(nextActive);
        }
      }

      rafId = requestAnimationFrame(frame);
    };

    rafId = requestAnimationFrame(frame);
    return () => {
      cancelAnimationFrame(rafId);
      cancelAnimationFrame(scrambleRaf);
    };
  }, []);

  function goToSlide(targetIdx: number) {
    const section = sectionRef.current;
    if (!section) return;
    const clamped = Math.max(
      0,
      Math.min(FEATURED_SLIDES.length - 1, targetIdx)
    );
    const vh = window.innerHeight;
    const maxScroll = Math.max(1, section.offsetHeight - vh);
    const sectionTop = section.getBoundingClientRect().top + window.scrollY;
    const targetScroll =
      sectionTop + (clamped / (FEATURED_SLIDES.length - 1)) * maxScroll;

    window.scrollTo({ top: targetScroll, behavior: "smooth" });
  }

  return (
    <section
      id="gallery"
      ref={sectionRef}
      className="relative bg-[#15120F] text-[#F2EEE8] border-t border-[#F2EEE8]/10"
    >
      <div
        className="sticky top-0 h-[100dvh] overflow-hidden"
        style={{ perspective: "1400px" }}
      >
        <div
          className="relative w-full h-full"
          style={{ transformStyle: "preserve-3d" }}
        >
          {FEATURED_SLIDES.map((project, i) => (
            <div
              key={project.slug}
              ref={(el) => {
                slideRefs.current[i] = el;
              }}
              className="absolute inset-y-0 left-0 w-screen md:w-[80vw] h-full"
            >
              {/* Text Block */}
              <div
                ref={(el) => {
                  txtRefs.current[i] = el;
                }}
                className="absolute left-[5vw] right-[5vw] top-[84px] md:left-[8vw] md:right-auto md:top-1/2 md:-translate-y-1/2 md:w-[27vw]"
              >
                <p className="text-[10px] sm:text-[11px] uppercase tracking-[0.26em] md:tracking-[0.32em] text-[#F2EEE8]/60">
                  Project 0{i + 1} / 0{FEATURED_SLIDES.length} •{" "}
                  {project.category}
                </p>
                <h3
                  ref={(el) => {
                    titleRefs.current[i] = el;
                  }}
                  className="font-editorial font-medium text-[clamp(24px,6.8vw,34px)] md:text-[max(32px,calc(58*var(--u)))] leading-[1.02] md:leading-[0.98] tracking-[-0.02em] uppercase mt-2 mb-3 md:mt-4 md:mb-6 text-white"
                >
                  {project.name}
                </h3>
                <hr className="border-t border-[#F2EEE8]/18 mb-2.5 md:mb-4" />
                <p className="text-[10px] sm:text-[11px] uppercase tracking-[0.24em] md:tracking-[0.28em] text-[#F2EEE8]/55">
                  Scale &amp; Status
                </p>
                <p className="text-lg sm:text-xl md:text-[calc(30*var(--u))] font-normal text-[#B9974F] tabular-nums-clean mt-1 mb-2 md:mt-2 md:mb-4">
                  {project.scale} • {project.status}
                </p>
                <p className="text-[13px] md:text-[calc(14*var(--u))] leading-[1.55] md:leading-[1.6] text-[#F2EEE8]/70 max-w-full md:max-w-[340px] line-clamp-3 md:line-clamp-none">
                  {project.summary}
                </p>
                <Link
                  href="/#contact"
                  className="inline-flex items-center gap-1.5 mt-3.5 md:mt-7 text-[11px] uppercase tracking-[0.24em] md:tracking-[0.26em] text-[#F2EEE8] border-b border-[#F2EEE8]/40 pb-1 hover:border-[#B9974F] hover:text-[#B9974F] transition-colors"
                >
                  Enquire About Project
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </div>

              {/* 3D Turning Card */}
              <div
                ref={(el) => {
                  cardRefs.current[i] = el;
                }}
                className="absolute left-[5vw] w-[90vw] top-[76%] h-[28vh] sm:top-[74%] sm:h-[32vh] md:left-[41vw] md:top-1/2 md:w-[44vw] md:h-[min(62vh,34vw)] rounded-[14px] overflow-hidden bg-[#222] shadow-[0_30px_80px_rgba(0,0,0,0.5)] border border-[#F2EEE8]/10"
              >
                <Image
                  src={project.imageUrl}
                  alt={`${project.name} — ${project.location}`}
                  fill
                  sizes="(max-width: 768px) 86vw, 44vw"
                  className="object-cover"
                />
                <div className="absolute bottom-4 left-4 bg-[#15120F]/85 backdrop-blur-sm px-3.5 py-2 rounded text-[11px] uppercase tracking-[0.2em] text-[#F2EEE8]">
                  {project.location}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Navigation Arrows (Desktop) */}
        <button
          type="button"
          onClick={() => goToSlide(activeIdx - 1)}
          disabled={activeIdx === 0}
          aria-label="Previous project"
          className="hidden md:flex items-center justify-center w-11 h-11 absolute left-[2vw] top-1/2 -translate-y-1/2 text-[#F2EEE8]/70 hover:text-white disabled:opacity-25 transition-opacity z-20"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>
        <button
          type="button"
          onClick={() => goToSlide(activeIdx + 1)}
          disabled={activeIdx === FEATURED_SLIDES.length - 1}
          aria-label="Next project"
          className="hidden md:flex items-center justify-center w-11 h-11 absolute right-[2vw] top-1/2 -translate-y-1/2 text-[#F2EEE8]/70 hover:text-white disabled:opacity-25 transition-opacity z-20"
        >
          <ChevronRight className="w-6 h-6" />
        </button>

        {/* Navigation Controls (Mobile) */}
        <div className="flex md:hidden items-center justify-between absolute inset-x-[5vw] bottom-4 z-20">
          <span className="text-[11px] uppercase tracking-[0.22em] text-[#F2EEE8]/65 tabular-nums-clean">
            0{activeIdx + 1} / 0{FEATURED_SLIDES.length}
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => goToSlide(activeIdx - 1)}
              disabled={activeIdx === 0}
              aria-label="Previous project"
              className="flex items-center justify-center w-9 h-9 rounded-full border border-[#F2EEE8]/25 bg-[#15120F]/80 text-[#F2EEE8] disabled:opacity-30"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => goToSlide(activeIdx + 1)}
              disabled={activeIdx === FEATURED_SLIDES.length - 1}
              aria-label="Next project"
              className="flex items-center justify-center w-9 h-9 rounded-full border border-[#F2EEE8]/25 bg-[#15120F]/80 text-[#F2EEE8] disabled:opacity-30"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Bottom Progress Bar */}
        <div className="absolute inset-x-0 bottom-0 h-[2px] bg-[#F2EEE8]/10">
          <div
            ref={progRef}
            className="h-full bg-[#B9974F] w-0"
          />
        </div>
      </div>
    </section>
  );
}
