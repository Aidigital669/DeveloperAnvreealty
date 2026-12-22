import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageHero } from "@/components/ui/PageHero";
import { ArrowRight, Check } from "lucide-react";

export const metadata: Metadata = {
  title: "Industrial & Logistics Real Estate",
  description:
    "Industrial parks, land aggregation, Grade-A warehousing, logistics hubs, and built-to-suit facilities in Pune and Talegaon.",
};

export default function IndustrialLogisticsPage() {
  return (
    <>
      <PageHero
        eyebrow="Sector Vertical • Industrial & Logistics"
        title="Developing Infrastructure for Industry and Growth"
        subtitle="Industrial parks, contiguous industrial land aggregation, warehousing, logistics parks, factory buildings, and built-to-suit facilities."
        imageUrl="/images/project-industrial.jpg"
        primaryCta={{
          label: "Discuss Industrial Requirements",
          href: "/contact",
        }}
      />

      <section className="py-20 lg:py-28 bg-[#F5F2EA]">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <h2 className="font-editorial text-4xl text-[#17211E]">
              Built-to-Suit &amp; Logistics Capabilities
            </h2>
            <p className="text-base text-[#77776E] leading-relaxed">
              We serve manufacturing enterprises, third-party logistics (3PL)
              operators, and supply-chain tenants requiring compliant,
              highway-connected industrial infrastructure.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-[#242824]">
              {[
                "Industrial Parks",
                "Industrial Land Aggregation",
                "Grade-A Warehousing",
                "Logistics Parks",
                "Factory Buildings",
                "Built-to-Suit Facilities",
              ].map((item) => (
                <div key={item} className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-[#B9974F] shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>

            <div className="border border-[#B9974F] bg-white p-6">
              <p className="text-xs uppercase tracking-[0.16em] text-[#B9974F]">
                Featured Mandate • Talegaon
              </p>
              <h3 className="font-editorial text-2xl text-[#17211E] mt-1">
                40-Acre Industrial &amp; Logistics Park Association
              </h3>
              <p className="text-xs text-[#77776E] mt-2 leading-relaxed">
                Located in the Talegaon industrial corridor, structured as an
                ongoing association mandate (current phase status subject to
                formal confirmation).
              </p>
            </div>

            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#17211E] text-[#F5F2EA] text-xs uppercase tracking-[0.14em]"
            >
              Enquire for Built-to-Suit / Land
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="lg:col-span-6 relative h-96 lg:h-[480px] border border-[#D8D2C6] overflow-hidden">
            <Image
              src="/images/project-industrial.jpg"
              alt="Talegaon Industrial & Logistics Park"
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
