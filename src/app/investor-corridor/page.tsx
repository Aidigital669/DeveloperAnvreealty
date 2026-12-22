import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { InvestorEnquiryForm } from "@/components/forms/InvestorEnquiryForm";
import { INVESTOR_CORRIDOR_JOURNEY } from "@/lib/data";

export const metadata: Metadata = {
  title: "ANV Investor Corridor",
  description:
    "Invest Together. Develop Together. Grow Together. Project-specific real estate participation models through the ANV Investor Corridor.",
};

export default function InvestorCorridorPage() {
  return (
    <>
      <PageHero
        eyebrow="ANV Investor Corridor"
        title="Invest Together. Develop Together. Grow Together."
        subtitle="Connecting aligned individual, HNI, family office, and institutional investors with vetted real estate development and asset aggregation mandates."
        imageUrl="/images/investor-corridor.jpg"
      />

      <section className="py-20 lg:py-28 bg-[#17211E] text-[#F5F2EA]">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
          <div className="mb-16">
            <p className="text-xs uppercase tracking-[0.22em] text-[#B9974F] mb-3">
              How It Works
            </p>
            <h2 className="font-editorial text-4xl text-white mb-10">
              Seven-Stage Participation Framework
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-7 gap-4">
              {INVESTOR_CORRIDOR_JOURNEY.map((j) => (
                <div
                  key={j.step}
                  className="border border-[#D8D2C6]/20 bg-[#26332E]/45 p-5"
                >
                  <span className="text-xs font-semibold text-[#B9974F]">
                    {j.step}
                  </span>
                  <h3 className="font-editorial text-lg text-white mt-2 mb-2">
                    {j.title}
                  </h3>
                  <p className="text-xs text-[#D8D2C6]/75 leading-relaxed">
                    {j.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div
            id="enquire"
            className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start border-t border-[#D8D2C6]/15 pt-16"
          >
            <div className="lg:col-span-5 space-y-6">
              <p className="text-xs uppercase tracking-[0.22em] text-[#B9974F]">
                Private Mandate Desk
              </p>
              <h2 className="font-editorial text-4xl text-white">
                Explore Investment Opportunities
              </h2>
              <p className="text-sm text-[#D8D2C6]/80 leading-relaxed">
                Complete the investor profile form to receive structured
                information on project-specific equity, bulk inventory, land,
                industrial, or healthcare real estate opportunities.
              </p>
              <div className="p-5 border border-[#B9974F]/40 bg-[#26332E]/40 text-xs text-[#D8D2C6]/80 leading-relaxed">
                <strong>Legal &amp; Regulatory Disclaimer:</strong> ANV REEALTY
                does not offer guaranteed returns, fixed yields, assured
                profits, or public deposit schemes. All investment ranges shown
                are indicative business-planning segments only and are subject
                to applicable regulatory and legal review.
              </div>
            </div>

            <div className="lg:col-span-7 border border-[#D8D2C6]/20 bg-[#26332E]/40 p-7 lg:p-10">
              <InvestorEnquiryForm dark />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
