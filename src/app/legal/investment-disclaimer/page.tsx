import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Investment Disclaimer",
  description:
    "Regulatory and legal disclaimer for ANV Investor Corridor and ANV REEALTY.",
};

export default function InvestmentDisclaimerPage() {
  return (
    <section className="pt-36 pb-24 bg-[#F5F2EA]">
      <div className="max-w-3xl mx-auto px-6 space-y-6 text-sm text-[#242824] leading-relaxed">
        <p className="text-xs uppercase tracking-[0.2em] text-[#B9974F]">
          Regulatory Notice
        </p>
        <h1 className="font-editorial text-4xl sm:text-5xl text-[#17211E]">
          Investment Disclaimer
        </h1>
        <p>
          The ANV Investor Corridor section on this website is an informational
          introduction to ANV REEALTY&apos;s project-specific real estate
          development, co-investment, and asset aggregation capabilities.
        </p>
        <p>
          Nothing contained on this website constitutes a public offer,
          advertisement of a collective investment scheme, solicitation of
          deposits, or an offer to sell or buy securities.
        </p>
        <p>
          ANV REEALTY does not publish, promise, or imply guaranteed returns,
          fixed yields, or assured profits. Any indicative amount ranges
          displayed in enquiry forms are internal business-planning segments
          only, and do not represent confirmed investment minimums.
        </p>
        <p>
          All participation models are project-specific, privately negotiated,
          and subject to independent due diligence, formal legal
          documentation, and applicable regulatory and legal review under Indian
          law.
        </p>
      </div>
    </section>
  );
}
