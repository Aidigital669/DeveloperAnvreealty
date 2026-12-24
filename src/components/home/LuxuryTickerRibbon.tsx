"use client";

import React from "react";

const RIBBON_ITEMS = [
  "INSTITUTIONAL REAL ESTATE EXPOSURE • LAND ECONOMICS, FEASIBILITY, STRUCTURING & EXECUTION",
  "10 VERTICALS INTEGRATED LIFECYCLE • DEVELOPMENT, EQUITY, BULK INVENTORY, LEASING & ADVISORY",
  "VERIFIED TITLE DILIGENCE • PUNE, MUMBAI & DUBAI COMMERCIAL & RESIDENTIAL PORTFOLIOS",
  "DIRECT DEVELOPER MANDATES • HIGH-YIELD PRE-LEASED & GRADE-A OFFICE ASSETS",
];

export function LuxuryTickerRibbon() {
  return (
    <div className="w-full overflow-hidden bg-[#141412] border-y border-zinc-800 py-2.5 select-none group">
      <div className="flex w-max animate-[marquee_36s_linear_infinite] group-hover:[animation-play-state:paused]">
        {[0, 1].map((dup) => (
          <div key={dup} className="flex items-center shrink-0">
            {RIBBON_ITEMS.map((text, idx) => (
              <React.Fragment key={`${dup}-${idx}`}>
                <span className="text-[11px] font-bold tracking-[0.22em] uppercase text-zinc-100 whitespace-nowrap px-6">
                  {text}
                </span>
                <span
                  className="text-[#C5A028] text-xs shrink-0"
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
