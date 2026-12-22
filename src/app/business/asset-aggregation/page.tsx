import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/ui/PageHero";
import { ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Asset Aggregation",
  description:
    "Bulk inventory acquisition, barter-based inventory acquisition, and completed inventory strategies by ANV REEALTY.",
};

export default function AssetAggregationPage() {
  return (
    <>
      <PageHero
        eyebrow="Business Vertical • Asset Aggregation"
        title="Bulk Inventory, Barter Structuring & Portfolio Consolidation"
        subtitle="Unlocking wholesale entry basis through negotiated bulk unit acquisitions, construction-linked barter, and ready-asset aggregation."
        imageUrl="/images/project-commercial.jpg"
        primaryCta={{ label: "Discuss Inventory Mandate", href: "/contact" }}
      />

      <section className="py-20 lg:py-28 bg-[#F5F2EA]">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              title: "Bulk Inventory Acquisition",
              desc: "Negotiated acquisition of multiple residential or commercial units from developers seeking velocity capital.",
            },
            {
              title: "Barter-Based Acquisitions",
              desc: "Acquiring demarcated property inventory against agreed construction contracting, project execution, or material supply.",
            },
            {
              title: "Completed Inventory Strategy",
              desc: "Acquiring ready units for strategic resale, corporate leasing, rental yield, or long-term capital appreciation.",
            },
          ].map((item) => (
            <div
              key={item.title}
              className="border border-[#D8D2C6] bg-white p-8"
            >
              <h2 className="font-editorial text-2xl text-[#17211E] mb-3">
                {item.title}
              </h2>
              <p className="text-sm text-[#77776E] leading-relaxed mb-6">
                {item.desc}
              </p>
              <Link
                href="/contact"
                className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.14em] text-[#17211E] font-semibold hover:text-[#B9974F]"
              >
                Connect With Aggregation Desk
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
