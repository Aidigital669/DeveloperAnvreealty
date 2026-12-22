import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageHero } from "@/components/ui/PageHero";
import { ArrowRight, Check } from "lucide-react";

export const metadata: Metadata = {
  title: "Land & Plotting",
  description:
    "Land acquisition, contiguous aggregation, land banking, and plotting initiatives in Mulshi and Saswad, Pune.",
};

export default function LandPlottingPage() {
  return (
    <>
      <PageHero
        eyebrow="Sector Vertical • Land & Plotting"
        title="Strategic Land Aggregation & Plotted Developments"
        subtitle="Identifying, verifying, and aggregating land parcels across high-potential corridors including Mulshi and Saswad."
        imageUrl="/images/project-plotting.jpg"
        primaryCta={{
          label: "Explore Land Opportunities",
          href: "/contact",
        }}
      />

      <section className="py-20 lg:py-28 bg-[#F5F2EA]">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <h2 className="font-editorial text-4xl text-[#17211E]">
              Mulshi &amp; Saswad Plotting Initiatives
            </h2>
            <p className="text-base text-[#77776E] leading-relaxed">
              From scenic weekend-home belts in Mulshi to infrastructure-driven
              growth corridors in Saswad, we curate demarcated land parcels with
              clear title diligence and planned internal infrastructure.
            </p>
            <ul className="space-y-3 text-sm text-[#242824]">
              {[
                "Contiguous land sourcing and title verification",
                "Demarcated plotting with internal roads and basic utilities",
                "Long-term land banking and strategic divestment",
                "Multiple opportunities structured on a project-specific basis",
              ].map((item) => (
                <li key={item} className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-[#B9974F] shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#17211E] text-[#F5F2EA] text-xs uppercase tracking-[0.14em]"
            >
              Enquire About Plotting &amp; Land
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="lg:col-span-6 relative h-96 lg:h-[460px] border border-[#D8D2C6] overflow-hidden">
            <Image
              src="/images/project-plotting.jpg"
              alt="Mulshi and Saswad Plotting Initiatives"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>
    </>
  );
}
