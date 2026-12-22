"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";

const STAGE_URLS = [
  "/images/hero-stage-1-land.jpg",
  "/images/hero-stage-2-construction.jpg",
  "/images/hero-stage-3-developed.jpg",
];

function clamp(v: number, min = 0, max = 1) {
  return Math.max(min, Math.min(max, v));
}

function easeIO(x: number) {
  return 0.5 - 0.5 * Math.cos(Math.PI * x);
}

function smoothstep(x: number) {
  return x * x * (3 - 2 * x);
}

function splitChars(text: string) {
  return text.split("").map((ch, idx) => (
    <span key={idx} className="hero-ch">
      {ch}
    </span>
  ));
}

/**
 * Draws a sleek architectural scale figure ("dummy person") walking along the road
 * whose stride phase and position respond directly to scroll progress.
 */
function drawWalkingPerson(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  scale: number,
  stridePhase: number,
  stageIdx: number
) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);

  const swing = Math.sin(stridePhase) * 8;
  const bob = Math.abs(Math.cos(stridePhase)) * 2.2;

  // Ground shadow
  ctx.fillStyle = "rgba(23, 33, 30, 0.28)";
  ctx.beginPath();
  ctx.ellipse(0, 2, 13, 3.5, 0, 0, Math.PI * 2);
  ctx.fill();

  // Subtle gold halo ring around person so they stand out clearly on the road
  ctx.strokeStyle = "rgba(185, 151, 79, 0.65)";
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.ellipse(0, 2, 18, 5.5, 0, 0, Math.PI * 2);
  ctx.stroke();

  ctx.translate(0, -bob);
  ctx.strokeStyle = "#17211E";
  ctx.fillStyle = "#17211E";
  ctx.lineCap = "round";
  ctx.lineJoin = "round";

  // Back leg
  ctx.lineWidth = 3.2;
  ctx.beginPath();
  ctx.moveTo(0, -22);
  ctx.lineTo(-swing * 0.85, -1);
  ctx.stroke();

  // Front leg
  ctx.beginPath();
  ctx.moveTo(0, -22);
  ctx.lineTo(swing * 0.85, -1);
  ctx.stroke();

  // Torso (tailored architectural coat)
  ctx.beginPath();
  ctx.moveTo(-5.5, -42);
  ctx.lineTo(5.5, -42);
  ctx.lineTo(4.5, -21);
  ctx.lineTo(-4.5, -21);
  ctx.closePath();
  ctx.fill();

  // Back arm
  ctx.lineWidth = 2.6;
  ctx.beginPath();
  ctx.moveTo(-3, -40);
  ctx.lineTo(-5 + swing * 0.65, -24);
  ctx.stroke();

  // Front arm (holding rolled blueprint in stage 0/1, briefcase in stage 2)
  ctx.beginPath();
  ctx.moveTo(3, -40);
  ctx.lineTo(5 - swing * 0.65, -24);
  ctx.stroke();

  if (stageIdx < 2) {
    // Rolled blueprint tube in muted gold
    ctx.strokeStyle = "#B9974F";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(3 - swing * 0.65, -27);
    ctx.lineTo(11 - swing * 0.65, -21);
    ctx.stroke();
  } else {
    // Briefcase in gold-accented dark leather
    ctx.fillStyle = "#B9974F";
    ctx.fillRect(2 - swing * 0.65, -24, 9, 6);
  }

  // Head
  ctx.fillStyle = "#17211E";
  ctx.beginPath();
  ctx.arc(0.5, -49, 5, 0, Math.PI * 2);
  ctx.fill();

  // Safety hard-hat in Stage 2 (construction)
  if (stageIdx === 1) {
    ctx.fillStyle = "#B9974F";
    ctx.beginPath();
    ctx.arc(0.5, -51, 5.6, Math.PI, 0);
    ctx.fill();
    ctx.fillRect(-5.5, -51.5, 12, 1.8);
  }

  ctx.restore();
}

export function HeroSection() {
  const heroRef = useRef<HTMLElement>(null);
  const plateRef = useRef<HTMLImageElement>(null);
  const cvRef = useRef<HTMLCanvasElement>(null);
  const cellsRef = useRef<HTMLCanvasElement>(null);
  const scrimLRef = useRef<HTMLDivElement>(null);
  const copyARef = useRef<HTMLDivElement>(null);
  const copyBRef = useRef<HTMLDivElement>(null);
  const activeStageRef = useRef(0);

  useEffect(() => {
    const heroEl = heroRef.current;
    const plateEl = plateRef.current;
    const cv = cvRef.current;
    const cellsCv = cellsRef.current;
    const scrimLEl = scrimLRef.current;
    const copyAEl = copyARef.current;
    const copyBEl = copyBRef.current;
    if (!heroEl || !plateEl || !cv || !cellsCv || !copyAEl || !copyBEl) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const isSmall = () =>
      window.innerWidth <= 820 || window.innerHeight > window.innerWidth;

    const timersA: number[] = [];
    const timersB: number[] = [];
    let stateA = false;
    let stateB = false;

    function charsIn(block: HTMLElement, on: boolean, bucket: number[]) {
      while (bucket.length) window.clearTimeout(bucket.pop());
      const lines = block.querySelectorAll(".hero-line");
      const fades = block.querySelectorAll(".hero-fadeup");

      if (!on) {
        lines.forEach((ln) =>
          ln.querySelectorAll(".hero-ch").forEach((c) => c.classList.remove("in"))
        );
        fades.forEach((f) => f.classList.remove("in"));
        return;
      }

      lines.forEach((ln, li) => {
        ln.querySelectorAll(".hero-ch").forEach((c, i) => {
          const id = window.setTimeout(
            () => c.classList.add("in"),
            li * 30 + i * 8
          );
          bucket.push(id);
        });
      });

      fades.forEach((f, k) => {
        const id = window.setTimeout(() => f.classList.add("in"), 120 + k * 120);
        bucket.push(id);
      });
    }

    // 1. Staggered vertical bar load-reveal (#cells)
    let introDone = prefersReducedMotion;
    let cellsRaf = 0;

    function drawCells(ms: number) {
      if (!cellsCv) return;
      const ctx = cellsCv.getContext("2d");
      if (!ctx) return;
      const W = cellsCv.width;
      const H = cellsCv.height;
      const small = isSmall();
      const GC = small ? 5 : 10;
      const BAR = 280;
      const STAG = small ? 90 : 52;

      ctx.clearRect(0, 0, W, H);
      ctx.fillStyle = "#F4EDE4";
      for (let c = 0; c < GC; c++) {
        const p = easeIO(clamp((ms - c * STAG) / BAR));
        if (p < 1) {
          const x0 = Math.round((c * W) / GC);
          const x1 = Math.round(((c + 1) * W) / GC);
          const y0 = Math.round(p * H);
          ctx.fillRect(x0, y0, x1 - x0, H - y0);
        }
      }
    }

    function sizeCanvases() {
      if (cellsCv) {
        cellsCv.width = window.innerWidth;
        cellsCv.height = window.innerHeight;
      }
      if (cv) {
        cv.width = window.innerWidth;
        cv.height = window.innerHeight;
      }
    }
    sizeCanvases();

    if (prefersReducedMotion) {
      cellsCv.style.display = "none";
      charsIn(copyAEl, true, timersA);
      stateA = true;
    } else {
      drawCells(0);
      let revealStarted = false;
      const startReveal = () => {
        if (revealStarted) return;
        revealStarted = true;
        const small = isSmall();
        const GC = small ? 5 : 10;
        const BAR = 280;
        const STAG = small ? 90 : 52;
        const DUR = (GC - 1) * STAG + BAR;

        window.setTimeout(() => {
          introDone = true;
        }, 150 + DUR - 250);

        window.setTimeout(() => {
          if (cellsCv) cellsCv.style.display = "none";
        }, 150 + DUR + 100);

        window.setTimeout(() => {
          const t0 = performance.now();
          const tickReveal = (now: number) => {
            const ms = now - t0;
            drawCells(ms);
            if (ms < DUR) {
              cellsRaf = requestAnimationFrame(tickReveal);
            }
          };
          cellsRaf = requestAnimationFrame(tickReveal);
        }, 150);
      };

      if (plateEl.complete && plateEl.naturalWidth > 0) {
        startReveal();
      } else {
        plateEl.addEventListener("load", startReveal, { once: true });
        window.setTimeout(startReveal, 2500);
      }
    }

    // 2. Preload 3 commercial stages
    const stageImages: HTMLImageElement[] = STAGE_URLS.map((url) => {
      const img = new window.Image();
      img.src = url;
      return img;
    });

    function drawCover(
      ctx: CanvasRenderingContext2D,
      img: HTMLImageElement,
      cw: number,
      ch: number,
      panX: number,
      zoom: number,
      alpha: number,
      riseClip?: number // 0..1 bottom-to-top reveal
    ) {
      if (!img.complete || img.naturalWidth === 0) return;
      const sw = img.naturalWidth;
      const sh = img.naturalHeight;
      const baseScale = Math.max(cw / sw, ch / sh);
      const scale = baseScale * zoom;
      const dw = sw * scale;
      const dh = sh * scale;
      const dx = (cw - dw) * 0.72 + panX;
      const dy = (ch - dh) * 0.5;

      ctx.save();
      if (riseClip !== undefined && riseClip < 1) {
        const topY = ch * (1 - riseClip);
        ctx.beginPath();
        ctx.rect(0, topY, cw, ch - topY);
        ctx.clip();
      }
      ctx.globalAlpha = alpha;
      ctx.drawImage(img, dx, dy, dw, dh);
      ctx.restore();
    }

    function drawCreativeOverlays(
      ctx: CanvasRenderingContext2D,
      cw: number,
      ch: number,
      pShow: number,
      stageIdx: number,
      small: boolean,
      panX: number
    ) {
      // Architectural site-elevation blueprint lines rising during construction
      const bpAlpha =
        pShow < 0.62
          ? Math.sin(clamp(pShow / 0.62) * Math.PI) * 0.5
          : 0;

      if (bpAlpha > 0.02) {
        ctx.save();
        ctx.strokeStyle = `rgba(185, 151, 79, ${bpAlpha})`;
        ctx.fillStyle = `rgba(23, 33, 30, ${bpAlpha * 1.3})`;
        ctx.lineWidth = 1;
        ctx.setLineDash([5, 5]);

        const baseX = (small ? cw * 0.58 : cw * 0.72) + panX;
        const levels = ["+00F PLINTH", "+04F PODIUM", "+08F TOWER"];
        levels.forEach((lbl, idx) => {
          const ly = ch * (0.64 - idx * 0.14);
          const progressLine = clamp((pShow - idx * 0.12) / 0.25);
          if (progressLine > 0) {
            ctx.beginPath();
            ctx.moveTo(baseX - 90 * progressLine, ly);
            ctx.lineTo(baseX + 120 * progressLine, ly);
            ctx.stroke();

            ctx.font = "600 10px Manrope, sans-serif";
            ctx.fillText(lbl, baseX + 128, ly + 3);
          }
        });
        ctx.restore();
      }

      // Walking figure ("dummy person") walking along the actual road in front of the building
      const roadStartX = small ? cw * 0.34 : cw * 0.48;
      const roadMidX = small ? cw * 0.48 : cw * 0.56;
      const roadEndX = small ? cw * 0.56 : cw * 0.61;

      const localX =
        pShow < 0.66
          ? roadStartX + (roadMidX - roadStartX) * smoothstep(pShow / 0.66)
          : roadMidX + (roadEndX - roadMidX) * smoothstep((pShow - 0.66) / 0.34);

      // Anchor person to the road coordinates so they pan left together with the road
      const personX = localX + panX;
      const roadY = small
        ? ch * 0.76 + (pShow * 0.04 * ch)
        : ch * 0.72 + (pShow * 0.06 * ch);

      const stridePhase = pShow * 36;
      const personScale = small ? 0.82 : 0.95;

      // Stage 3 subtle live streetlamp halos & golden shimmer locked to the tower
      if (pShow > 0.48) {
        const s3 = clamp((pShow - 0.48) / 0.42);
        const towerCenterX = (small ? cw * 0.62 : cw * 0.72) + panX;
        const towerTopY = ch * 0.22;
        const towerBotY = ch * 0.68;

        // Subtle golden-hour glass shimmer across the finished facade
        ctx.save();
        const shimmerX = towerCenterX - 130 + s3 * 260;
        const shimGrad = ctx.createLinearGradient(
          shimmerX - 45,
          towerTopY,
          shimmerX + 45,
          towerBotY
        );
        shimGrad.addColorStop(0, "rgba(255, 240, 200, 0)");
        shimGrad.addColorStop(
          0.5,
          `rgba(255, 232, 175, ${0.18 * Math.sin(s3 * Math.PI)})`
        );
        shimGrad.addColorStop(1, "rgba(255, 240, 200, 0)");
        ctx.fillStyle = shimGrad;
        ctx.fillRect(
          towerCenterX - 140,
          towerTopY,
          280,
          towerBotY - towerTopY
        );
        ctx.restore();

        // Warm boulevard streetlamp halos along the road
        ctx.save();
        [-110, -40, 35, 105].forEach((off, idx) => {
          const lp = clamp((s3 - idx * 0.1) / 0.3);
          if (lp > 0) {
            const lx = towerCenterX + off;
            const ly = ch * 0.69;
            const lGrad = ctx.createRadialGradient(lx, ly, 2, lx, ly, 22);
            lGrad.addColorStop(0, `rgba(255, 224, 150, ${0.55 * lp})`);
            lGrad.addColorStop(1, "rgba(255, 224, 150, 0)");
            ctx.fillStyle = lGrad;
            ctx.beginPath();
            ctx.arc(lx, ly, 22, 0, Math.PI * 2);
            ctx.fill();
          }
        });
        ctx.restore();
      }

      // Dashed path along the road behind the walking figure
      ctx.save();
      ctx.strokeStyle = "rgba(185, 151, 79, 0.65)";
      ctx.lineWidth = 1.5;
      ctx.setLineDash([4, 6]);
      ctx.beginPath();
      ctx.moveTo(roadStartX + panX, ch * 0.72);
      ctx.lineTo(personX, roadY);
      ctx.stroke();
      ctx.restore();

      drawWalkingPerson(ctx, personX, roadY, personScale, stridePhase, stageIdx);
    }

    let pShow = 0;
    let lastNow = performance.now();
    let mainRaf = 0;

    function heroFrame(now: number) {
      const dt = clamp((now - lastNow) / 1000, 0, 0.05);
      lastNow = now;

      if (!heroEl || !cv) return;
      const rect = heroEl.getBoundingClientRect();
      const maxScroll = Math.max(1, heroEl.offsetHeight - window.innerHeight);
      const raw = clamp(-rect.top / maxScroll);
      const heroP = clamp(raw / 0.86);

      const step = (heroP - pShow) * (1 - Math.exp(-10 * dt));
      pShow += step;
      if (Math.abs(heroP - pShow) < 0.0005) pShow = heroP;

      const nextStage = pShow < 0.28 ? 0 : pShow < 0.6 ? 1 : 2;
      if (nextStage !== activeStageRef.current) {
        activeStageRef.current = nextStage;
      }

      // Copy A opacity & blur
      const a = 1 - clamp((heroP - 0.52) / 0.1);
      copyAEl!.style.opacity = String(a);
      copyAEl!.style.filter = a < 0.999 ? `blur(${(1 - a) * 6}px)` : "none";

      if (introDone && heroP < 0.48 && !stateA) {
        stateA = true;
        charsIn(copyAEl!, true, timersA);
      } else if (heroP > 0.58 && stateA) {
        stateA = false;
        charsIn(copyAEl!, false, timersA);
      }

      // Copy B reveal
      if (heroP > 0.64 && !stateB) {
        stateB = true;
        copyBEl!.classList.add("on");
        charsIn(copyBEl!, true, timersB);
      } else if (heroP <= 0.64 && stateB) {
        stateB = false;
        copyBEl!.classList.remove("on");
        charsIn(copyBEl!, false, timersB);
      }

      if (scrimLEl) {
        const sOp = 1 - clamp((pShow - 0.45) / 0.25);
        scrimLEl.style.opacity = String(sOp);
        scrimLEl.style.visibility = sOp <= 0.005 ? "hidden" : "visible";
      }

      const small = isSmall();
      const travel = smoothstep(clamp((pShow - 0.66) / 0.34));
      const panX = small ? -cv.width * 0.25 * travel : -cv.width * 0.44 * travel;
      const zoom = 1 + 0.04 * travel;

      if (stageImages[0].complete && introDone) {
        const ctx = cv.getContext("2d");
        if (ctx) {
          const cw = cv.width;
          const ch = cv.height;
          // Fill base with warm #EDE3D8 paper so leftward pan reveals clean paper on right
          ctx.fillStyle = "#EDE3D8";
          ctx.fillRect(0, 0, cw, ch);

          if (pShow <= 0.34) {
            const blend12 = smoothstep(clamp(pShow / 0.34));
            drawCover(ctx, stageImages[0], cw, ch, panX, zoom, 1);
            if (blend12 > 0.005 && stageImages[1].complete) {
              // Building rises upward from the land parcel!
              drawCover(
                ctx,
                stageImages[1],
                cw,
                ch,
                panX,
                zoom,
                Math.min(1, blend12 * 1.15),
                0.22 + 0.78 * blend12
              );
            }
          } else if (pShow <= 0.68) {
            const blend23 = smoothstep(clamp((pShow - 0.34) / 0.34));
            drawCover(ctx, stageImages[1], cw, ch, panX, zoom, 1);
            if (blend23 > 0.005 && stageImages[2].complete) {
              // Completed commercial tower rises & finishes upward in the same way as Stage 2
              drawCover(
                ctx,
                stageImages[2],
                cw,
                ch,
                panX,
                zoom,
                Math.min(1, blend23 * 1.15),
                0.22 + 0.78 * blend23
              );
            }
          } else {
            drawCover(ctx, stageImages[2], cw, ch, panX, zoom, 1);
          }

          drawCreativeOverlays(ctx, cw, ch, pShow, nextStage, small, panX);

          if (cv.style.opacity !== "1") cv.style.opacity = "1";
          if (plateEl && plateEl.style.visibility !== "hidden") {
            plateEl.style.visibility = "hidden";
          }
        }
      }

      mainRaf = requestAnimationFrame(heroFrame);
    }

    mainRaf = requestAnimationFrame(heroFrame);

    const onResize = () => {
      sizeCanvases();
    };
    window.addEventListener("resize", onResize);

    return () => {
      cancelAnimationFrame(cellsRaf);
      cancelAnimationFrame(mainRaf);
      window.removeEventListener("resize", onResize);
      while (timersA.length) window.clearTimeout(timersA.pop());
      while (timersB.length) window.clearTimeout(timersB.pop());
    };
  }, []);

  return (
    <section
      id="hero"
      ref={heroRef}
      className="relative h-[330vh] bg-[#EDE3D8] text-[#2A211B]"
    >
      <div className="sticky top-0 h-[100dvh] overflow-hidden">
        {/* Media layer */}
        <div className="absolute inset-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            id="heroPlate"
            ref={plateRef}
            src={STAGE_URLS[0]}
            alt="ANV REEALTY — Commercial Land & Road Development"
            className="w-full h-full object-cover object-[74%_50%] md:object-[72%_50%]"
          />
          <canvas
            id="heroCv"
            ref={cvRef}
            className="absolute inset-0 w-full h-full opacity-0 pointer-events-none"
          />
        </div>

        {/* Desktop left scrim */}
        <div
          ref={scrimLRef}
          className="hidden md:block absolute inset-0 pointer-events-none"
          style={{
            background:
              "linear-gradient(90deg, rgba(237,227,216,0.92) 0%, rgba(237,227,216,0.78) 32%, rgba(237,227,216,0) 54%)",
          }}
        />

        {/* Mobile bottom scrim */}
        <div
          className="md:hidden absolute inset-x-0 bottom-0 h-[62%] pointer-events-none"
          style={{
            background:
              "linear-gradient(0deg, rgba(237,227,216,0.95) 0%, rgba(237,227,216,0.9) 48%, rgba(237,227,216,0) 100%)",
          }}
        />

        {/* Staggered vertical bar load-reveal canvas */}
        <canvas
          id="cells"
          ref={cellsRef}
          className="absolute inset-0 w-full h-full pointer-events-none z-30"
        />

        {/* Copy A (top-left on desktop, bottom on mobile) */}
        <div
          ref={copyARef}
          className="absolute left-[5vw] right-[5vw] bottom-[6vh] sm:left-[6vw] sm:right-[6vw] sm:bottom-[9vh] md:right-auto md:bottom-auto md:left-[calc(100*var(--u))] md:top-[calc(310*var(--u))] md:w-[calc(580*var(--u))] z-20 pointer-events-none"
        >
          <p className="hero-fadeup text-[13px] sm:text-[14px] md:text-[max(13px,calc(14.5*var(--u)))] leading-[1.6] text-[#77776E] max-w-full sm:max-w-[80vw] md:max-w-[calc(360*var(--u))] mb-4 sm:mb-5 md:mb-[calc(42*var(--u))]">
            An integrated real estate development and investment enterprise
            participating across development, strategic acquisitions, asset
            aggregation and project-specific investments.
          </p>
          <h1 className="font-editorial font-normal text-[clamp(30px,8.5vw,42px)] md:text-[max(36px,calc(68*var(--u)))] leading-[1.06] tracking-[-0.02em]">
            <span className="hero-line block text-[#8B7F74] font-normal">
              {splitChars("Creating Assets.")}
            </span>
            <span className="hero-line block text-[#17211E] font-medium">
              {splitChars("Unlocking Value —")}
            </span>
          </h1>
        </div>

        {/* Copy B (shown on right as the developed commercial tower glides left) */}
        <div
          ref={copyBRef}
          className="absolute left-[5vw] right-[5vw] bottom-[6vh] sm:left-[6vw] sm:right-[6vw] sm:bottom-[9vh] md:left-auto md:bottom-auto md:right-[calc(90*var(--u))] md:top-[calc(310*var(--u))] md:w-[calc(600*var(--u))] md:text-right z-20 pointer-events-none [&.on]:pointer-events-auto"
        >
          <p className="hero-fadeup text-[13px] sm:text-[14px] md:text-[max(13px,calc(14.5*var(--u)))] leading-[1.6] text-[#2A211B]/85 max-w-full sm:max-w-[80vw] md:max-w-[calc(360*var(--u))] md:ml-auto mb-4 sm:mb-5 md:mb-[calc(42*var(--u))]">
            Developers | Investors | Asset Aggregators | Strategic Real Estate
            Partners — Pune, Maharashtra, India.
          </p>
          <h1 className="font-editorial font-normal text-[clamp(30px,8.5vw,42px)] md:text-[max(36px,calc(68*var(--u)))] leading-[1.06] tracking-[-0.02em]">
            <span className="hero-line block text-[#8B7F74] font-normal">
              {splitChars("— Building Wealth")}
            </span>
            <span className="hero-line block text-[#17211E] font-medium">
              {splitChars("Together.")}
            </span>
          </h1>

          <div className="hero-fadeup mt-5 sm:mt-7 md:mt-[calc(34*var(--u))] flex flex-wrap items-center md:justify-end gap-3 sm:gap-4 md:gap-[calc(22*var(--u))] text-[13px] md:text-[calc(13.5*var(--u))]">
            <Link
              href="#capabilities"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 md:px-[calc(24*var(--u))] md:py-[calc(13*var(--u))] rounded-full bg-[#17211E] text-[#EDE3D8] font-medium hover:bg-[#26332E] transition-colors"
            >
              Explore Our Capabilities
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="#investor-corridor"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 py-1.5 text-[#2A211B] hover:text-[#B9974F] font-medium transition-colors"
            >
              Discover Investor Corridor
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
