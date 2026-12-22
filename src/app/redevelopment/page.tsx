import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/ui/PageHero";
import { ArrowRight, Check } from "lucide-react";

export const metadata: Metadata = {
  title: "Redevelopment",
  description:
    "Urban redevelopment partnerships for housing societies and landowners in Pune.",
};

export default function RedevelopmentPage() {
  return (
    <>
      <PageHero
        eyebrow="Sector Vertical • Urban Redevelopment"
        title="Transforming Established Urban Neighbourhoods"
        subtitle="Structured redevelopment mandates for cooperative housing societies and urban landowners in prime locations such as Aundh and central Pune."
        imageUrl="/images/about-architecture.jpg"
        primaryCta={{
          label: "Submit Society Redevelopment Enquiry",
          href: "/partnerships?type=Housing%20Society",
        }}
      />

      <section className="py-20 lg:py-28 bg-[#F5F2EA]">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12 grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div className="border border-[#D8D2C6] bg-white p-8 lg:p-10 space-y-5">
            <h2 className="font-editorial text-3xl text-[#17211E]">
              Our Redevelopment Approach
            </h2>
            <p className="text-sm text-[#77776E] leading-relaxed">
              Redevelopment requires transparent communication with managing
              committees, realistic FSI/TDR feasibility, bankable execution
              timelines, and disciplined construction quality.
            </p>
            <ul className="space-y-3 text-sm text-[#242824]">
              {[
                "Comprehensive legal, title, and DCR feasibility study",
                "Transparent member entitlement and corpus structuring",
                "RERA-compliant documentation and milestone reporting",
                "Disciplined construction execution backed by engineering oversight",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[#B9974F] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="border border-[#D8D2C6] bg-[#17211E] text-[#F5F2EA] p-8 lg:p-10 flex flex-col justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-[#B9974F] mb-3">
                Upcoming Mandate • Aundh
              </p>
              <h3 className="font-editorial text-3xl text-white mb-3">
                Codename D — Aundh, Pune
              </h3>
              <p className="text-sm text-[#D8D2C6]/80 leading-relaxed mb-6">
                An upcoming 60,000 sq. ft. urban development mandate in Aundh,
                reflecting our focus on established, supply-constrained Pune
                neighbourhoods.
              </p>
            </div>
            <Link
              href="/partnerships?type=Housing%20Society"
              className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#B9974F] text-[#17211E] text-xs font-semibold uppercase tracking-[0.14em] self-start"
            >
              Initiate Society Discussion
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
