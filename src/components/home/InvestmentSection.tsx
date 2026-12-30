"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, ArrowUpRight, ShieldCheck, TrendingUp } from "lucide-react";
import { RevealLines } from "@/components/ui/RevealText";

type ThesisTab = "investor" | "anv";

const THESIS_DATA: Record<
  ThesisTab,
  {
    eyebrow: string;
    heading: string;
    summary: string;
    points: { title: string; detail: string }[];
  }
> = {
  investor: {
    eyebrow: "For Co-Investors & Property Buyers",
    heading: "Why Invest in Our Properties",
    summary:
      "Structured entry into high-conviction Pune, Mumbai, and Dubai real estate assets with institutional diligence and clear exit pathways.",
    points: [
      {
        title: "Verified Title & Legal Diligence",
        detail:
          "Comprehensive title verification, RERA/statutory compliance, and transparent documentation across every mandate.",
      },
      {
        title: "Wholesale & Early-Stage Entry",
        detail:
          "Negotiated bulk inventory and early-stage participation below standard retail market benchmarks.",
      },
      {
        title: "30+ Year Execution Pedigree",
        detail:
          "Construction underwriting backed by Viraj Projects' track record of 75+ delivered civil and infrastructure projects.",
      },
      {
        title: "Multi-Sector Asset Exposure",
        detail:
          "Balanced access across residential, Grade-A commercial, industrial warehousing, healthcare, and plotted land.",
      },
      {
        title: "Flexible Exit Pathways",
        detail:
          "Designed for retail resale, long-term institutional lease yields, or structured project-level monetisation.",
      },
    ],
  },
  anv: {
    eyebrow: "Our Capital & Underwriting Thesis",
    heading: "Why We Invest",
    summary:
      "We deploy our own balance sheet alongside partners where land economics, execution control, and demand fundamentals align.",
    points: [
      {
        title: "Disciplined Land Economics",
        detail:
          "Every acquisition is underwritten on micro-market absorption, feasibility, and downside protection.",
      },
      {
        title: "Direct Off-Market Sourcing",
        detail:
          "Long-standing developer, landowner, and contractor relationships unlock mandates before public launch.",
      },
      {
        title: "Barter & Bulk Capital Efficiency",
        detail:
          "Construction-linked barter and wholesale inventory aggregation reduce cash drag and improve project margins.",
      },
      {
        title: "End-to-End Execution Control",
        detail:
          "Active governance from land assembly and approvals through engineering delivery and final monetisation.",
      },
      {
        title: "Aligned Co-Investment Skin in the Game",
        detail:
          "ANV REEALTY participates directly alongside co-investors so incentives remain aligned across the lifecycle.",
      },
    ],
  },
};

const INVESTMENT_MODELS = [
  {
    code: "A",
    title: "Project Equity Participation",
    desc: "Investments in selected ongoing and upcoming developments alongside aligned development teams.",
  },
  {
    code: "B",
    title: "Bulk Inventory Acquisition",
    desc: "Negotiated wholesale acquisition of multiple residential or commercial units at attractive entry terms.",
  },
  {
    code: "C",
    title: "Early-Stage Participation",
    desc: "Participation at land acquisition, conceptualisation, pre-launch and construction stages, subject to applicable regulations.",
  },
  {
    code: "D",
    title: "Land Investment",
    desc: "Strategic land acquisition, contiguous aggregation, land banking, and structured divestment.",
  },
  {
    code: "E",
    title: "Barter-Based Acquisitions",
    desc: "Property inventory acquired against agreed construction services, project execution, or building materials.",
  },
  {
    code: "F",
    title: "Completed Inventory",
    desc: "Acquisition of ready inventory for strategic resale, institutional rental yield, or long-term holding.",
  },
];

export function InvestmentSection() {
  const [activeTab, setActiveTab] = useState<ThesisTab>("investor");
  const current = THESIS_DATA[activeTab];

  return (
    <section
      id="investment"
      className="py-16 sm:py-24 lg:py-32 bg-[#26332E] text-[#F5F2EA]"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-6 lg:px-12">
        {/* Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end mb-12 lg:mb-16 border-b border-[#D8D2C6]/15 pb-8">
          <div className="lg:col-span-7">
            <p className="text-xs uppercase tracking-[0.24em] text-[#B9974F] mb-3">
              Investment First • Capital &amp; Aggregation Strategy
            </p>
            <RevealLines
              lines={[
                "Strategic Capital.",
                <span key="l2" className="text-[#B9974F]">
                  Attractive Entry. Real Value.
                </span>,
              ]}
              className="font-editorial text-4xl lg:text-5xl text-white leading-[1.08]"
            />
          </div>
          <div className="lg:col-span-5">
            <p className="text-sm text-[#D8D2C6]/85 leading-relaxed">
              ANV REEALTY leads with disciplined capital allocation—combining
              institutional underwriting with direct development and inventory
              aggregation across six structured participation models.
            </p>
          </div>
        </div>

        {/* Modern Segmented Control + Editorial Split Panel */}
        <div className="mb-16 lg:mb-20">
          <div className="inline-flex flex-wrap gap-1 p-1.5 rounded-full bg-[#17211E] border border-[#D8D2C6]/15 mb-8">
            <button
              type="button"
              onClick={() => setActiveTab("investor")}
              className={`relative px-5 py-2.5 rounded-full text-xs font-semibold uppercase tracking-[0.14em] transition-colors flex items-center gap-2 ${
                activeTab === "investor"
                  ? "text-[#17211E]"
                  : "text-[#D8D2C6]/80 hover:text-white"
              }`}
            >
              {activeTab === "investor" && (
                <motion.span
                  layoutId="investmentThesisTab"
                  transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  className="absolute inset-0 rounded-full bg-[#B9974F]"
                />
              )}
              <ShieldCheck className="w-3.5 h-3.5 relative z-10" />
              <span className="relative z-10">Why Invest in Our Properties</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab("anv")}
              className={`relative px-5 py-2.5 rounded-full text-xs font-semibold uppercase tracking-[0.14em] transition-colors flex items-center gap-2 ${
                activeTab === "anv"
                  ? "text-[#17211E]"
                  : "text-[#D8D2C6]/80 hover:text-white"
              }`}
            >
              {activeTab === "anv" && (
                <motion.span
                  layoutId="investmentThesisTab"
                  transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  className="absolute inset-0 rounded-full bg-[#B9974F]"
                />
              )}
              <TrendingUp className="w-3.5 h-3.5 relative z-10" />
              <span className="relative z-10">Why We Invest</span>
            </button>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.28, ease: [0.2, 0.8, 0.2, 1] }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start"
            >
              {/* Left Editorial Summary */}
              <div className="lg:col-span-5 space-y-5 lg:sticky lg:top-28">
                <p className="text-[11px] uppercase tracking-[0.22em] text-[#B9974F]">
                  {current.eyebrow}
                </p>
                <h3 className="font-editorial text-3xl sm:text-4xl text-white leading-[1.1]">
                  {current.heading}
                </h3>
                <p className="text-sm sm:text-base text-[#D8D2C6]/80 leading-relaxed">
                  {current.summary}
                </p>
                <div className="pt-2">
                  <Link
                    href="#investor-corridor"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#B9974F] text-[#17211E] text-xs font-semibold uppercase tracking-[0.14em] hover:bg-[#cbb06e] transition-colors"
                  >
                    Explore Investor Corridor
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>

              {/* Right Hairline-Divided Numbered Points */}
              <div className="lg:col-span-7 divide-y divide-[#D8D2C6]/15 border-y border-[#D8D2C6]/15">
                {current.points.map((point, idx) => (
                  <div
                    key={point.title}
                    className="py-5 sm:py-6 flex items-start gap-5 group"
                  >
                    <span className="text-xs font-semibold tracking-[0.2em] text-[#B9974F] tabular-nums-clean pt-1 shrink-0">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <div className="space-y-1.5">
                      <h4 className="font-editorial text-xl sm:text-2xl text-white group-hover:text-[#B9974F] transition-colors">
                        {point.title}
                      </h4>
                      <p className="text-sm text-[#D8D2C6]/75 leading-relaxed">
                        {point.detail}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Six Structured Participation Models (Hairline Architectural Grid) */}
        <div className="space-y-6">
          <p className="text-xs uppercase tracking-[0.22em] text-[#B9974F]">
            Six Structured Participation Models
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-[#D8D2C6]/15 border border-[#D8D2C6]/15">
            {INVESTMENT_MODELS.map((model) => (
              <div
                key={model.code}
                className="bg-[#17211E] p-7 lg:p-8 flex flex-col justify-between gap-5 hover:bg-[#1D2925] transition-colors group"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-xs font-semibold tracking-[0.2em] text-[#B9974F]">
                      MODEL {model.code}
                    </span>
                    <ArrowUpRight className="w-4 h-4 text-[#D8D2C6]/40 group-hover:text-[#B9974F] transition-colors" />
                  </div>
                  <h3 className="font-editorial text-2xl text-white mb-2.5">
                    {model.title}
                  </h3>
                  <p className="text-sm text-[#D8D2C6]/75 leading-relaxed">
                    {model.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
