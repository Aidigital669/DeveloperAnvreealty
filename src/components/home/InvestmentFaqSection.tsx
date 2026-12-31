"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Minus, Plus } from "lucide-react";

const INVESTMENT_FAQS = [
  {
    q: "What types of real estate investment opportunities does ANV REEALTY offer?",
    a: "ANV REEALTY structures project-specific opportunities across Project Equity Participation, Bulk Inventory Acquisition, Early-Stage Participation (land, pre-launch, and construction phases), Land Investment & Aggregation, and specialised Industrial, Logistics, and Healthcare real estate mandates.",
  },
  {
    q: "How does the ANV Investor Corridor participation process work?",
    a: "Every mandate follows a structured 7-stage process: Opportunity Identification, Legal & Technical Due Diligence, Investment Structuring (equity, co-acquisition, joint development, or SPV), Co-Investor Onboarding, Milestone-Linked Capital Deployment, Ongoing Project Monitoring, and Structured Monetisation & Exit.",
  },
  {
    q: "Who can participate in ANV Investor Corridor opportunities?",
    a: "Individual investors, HNIs, family offices, and institutional or strategic partners seeking direct, project-specific real estate exposure in Pune and Maharashtra can submit their profile through our Investor Corridor desk, subject to formal KYC and applicable regulatory review.",
  },
  {
    q: "What indicative capital range is typically considered?",
    a: "Indicative business-planning segments generally span ₹25 Lakhs – ₹50 Lakhs, ₹50 Lakhs – ₹1 Crore, and ₹1 Crore – ₹5 Crore+, depending on whether the mandate involves bulk inventory co-acquisition, project equity, or land co-investment. Exact terms are shared privately per project.",
  },
  {
    q: "How are title diligence, governance, and construction quality managed?",
    a: "Each opportunity undergoes legal, title, and statutory feasibility verification before capital deployment. Construction oversight and cost engineering are further strengthened by our management-level strategic association with Viraj Projects (established 2001, with 75+ projects executed).",
  },
  {
    q: "What are the exit pathways, and are returns guaranteed?",
    a: "Potential monetisation pathways include retail unit resale, institutional leasing on completed commercial or industrial assets, or structured project-level exits. ANV REEALTY does not offer guaranteed returns, fixed yields, or assured profits; all participation is project-specific and subject to formal legal documentation and market conditions.",
  },
];

export function InvestmentFaqSection() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section
      id="faq"
      className="py-16 sm:py-24 lg:py-28 bg-[#F8F5EF] text-[#292D2B] border-t border-[#D8D2C6]"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-6 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
        {/* Left Intro */}
        <div className="lg:col-span-5 space-y-5 lg:sticky lg:top-28">
          <p className="text-xs uppercase tracking-[0.24em] text-[#B9974F]">
            Investor Clarity
          </p>
          <h2 className="font-editorial text-4xl lg:text-5xl text-[#1E4D42] leading-[1.1]">
            Frequently Asked Questions
          </h2>
          <p className="text-sm sm:text-base text-[#5C6460] leading-relaxed max-w-md">
            Key details on participation formats, due diligence, governance, and
            how ANV Investor Corridor mandates are structured.
          </p>
          <div className="pt-2">
            <Link
              href="/#investor-corridor"
              className="inline-flex items-center gap-2 px-6 py-3 bg-[#1E4D42] text-[#F8F5EF] text-xs font-semibold uppercase tracking-[0.14em] hover:bg-[#163B32] transition-colors"
            >
              Submit Investor Profile
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        {/* Right Accordion */}
        <div className="lg:col-span-7 divide-y divide-[#D8D2C6] border-y border-[#D8D2C6]">
          {INVESTMENT_FAQS.map((item, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div key={item.q} className="py-5 sm:py-6">
                <button
                  type="button"
                  onClick={() => setOpenIdx(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="w-full flex items-start justify-between gap-4 text-left group"
                >
                  <div className="flex items-baseline gap-4">
                    <span className="text-xs font-semibold tracking-[0.2em] text-[#B9974F] tabular-nums-clean shrink-0">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <span
                      className={`font-editorial text-xl sm:text-2xl leading-snug transition-colors ${
                        isOpen
                          ? "text-[#1E4D42]"
                          : "text-[#292D2B] group-hover:text-[#1E4D42]"
                      }`}
                    >
                      {item.q}
                    </span>
                  </div>
                  <span className="p-1.5 text-[#1E4D42] shrink-0 mt-0.5">
                    {isOpen ? (
                      <Minus className="w-4 h-4 text-[#B9974F]" />
                    ) : (
                      <Plus className="w-4 h-4" />
                    )}
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.26, ease: [0.2, 0.8, 0.2, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="pl-9 pr-8 pt-3 text-sm text-[#5C6460] leading-relaxed">
                        {item.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
