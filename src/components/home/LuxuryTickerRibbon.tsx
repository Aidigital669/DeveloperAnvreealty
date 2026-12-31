"use client";

import React from "react";
import { usePathname } from "next/navigation";

const RIBBON_ITEMS = [
  "INSTITUTIONAL REAL ESTATE EXPOSURE • LAND ECONOMICS, FEASIBILITY, STRUCTURING & EXECUTION",
  "10 VERTICALS INTEGRATED LIFECYCLE • DEVELOPMENT, EQUITY, BULK INVENTORY, LEASING & ADVISORY",
  "VERIFIED TITLE DILIGENCE • PUNE, MUMBAI & DUBAI COMMERCIAL & RESIDENTIAL PORTFOLIOS",
  "DIRECT DEVELOPER MANDATES • HIGH-YIELD PRE-LEASED & GRADE-A OFFICE ASSETS",
];

export function LuxuryTickerRibbon() {
  const pathname = usePathname();
  if (pathname.startsWith("/admin")) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 w-full overflow-hidden bg-[#163B32] border-t border-[#B9974F]/30 py-2.5 select-none group">
      <div className="flex w-max animate-[marquee_36s_linear_infinite] group-hover:[animation-play-state:paused]">
        {[0, 1].map((dup) => (
          <div key={dup} className="flex items-center shrink-0">
            {RIBBON_ITEMS.map((text, idx) => (
              <React.Fragment key={`${dup}-${idx}`}>
                <span className="text-[11px] font-bold tracking-[0.22em] uppercase text-[#F8F5EF] whitespace-nowrap px-6">
                  {text}
                </span>
                <span
                  className="text-[#B9974F] text-xs shrink-0"
                  aria-hidden="true"
                >
                  ◆
                </span>
              </React.Fragment>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
