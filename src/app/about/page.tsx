import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageHero } from "@/components/ui/PageHero";
import { VIRAJ_PROJECTS_CREDENTIALS } from "@/lib/data";
import { ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "About ANV REEALTY",
  description:
    "Learn about ANV REEALTY, an integrated real estate development, investment, and asset aggregation enterprise in Pune, Maharashtra.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="Corporate Profile"
        title="Integrated Real Estate Development, Capital & Asset Aggregation"
        subtitle="Headquartered in Pune, Maharashtra, ANV REEALTY operates across the complete real estate value chain—combining development discipline, strategic investments, and execution perspective."
        imageUrl="/images/about-architecture.jpg"
        primaryCta={{
          label: "Explore Our Capabilities",
          href: "/business",
        }}
      />

      <section className="py-20 lg:py-28 bg-[#F5F2EA]">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <p className="text-xs uppercase tracking-[0.22em] text-[#B9974F]">
              Who We Are
            </p>
            <h2 className="font-editorial text-4xl lg:text-5xl text-[#17211E] leading-[1.1]">
              Three Pillars of Our Enterprise
            </h2>
            <p className="text-base text-[#242824]/85 leading-relaxed">
              ANV REEALTY is structured around three reinforcing capabilities:
              we <strong>develop real estate</strong> across residential,
              commercial, industrial, and healthcare formats; we{" "}
              <strong>invest strategically</strong> at land, early-stage, and
              bulk-inventory levels; and we{" "}
              <strong>create structured partnership &amp; co-investment opportunities</strong>{" "}
              through the ANV Investor Corridor.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-4">
              <div className="border border-[#D8D2C6] bg-white p-6">
                <h3 className="font-editorial text-2xl text-[#17211E] mb-2">
                  Institutional Underwriting
                </h3>
                <p className="text-xs text-[#77776E] leading-relaxed">
                  Every mandate undergoes technical feasibility, title
                  diligence, and micro-market absorption review before capital
                  deployment.
                </p>
              </div>
              <div className="border border-[#D8D2C6] bg-white p-6">
                <h3 className="font-editorial text-2xl text-[#17211E] mb-2">
                  Long-Term Alignment
                </h3>
                <p className="text-xs text-[#77776E] leading-relaxed">
                  We work alongside landowners, developers, contractors, and
                  capital partners with transparent governance.
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 relative h-96 lg:h-[480px] border border-[#D8D2C6] overflow-hidden">
            <Image
              src="/images/hero-architecture.jpg"
              alt="ANV REEALTY Architectural Vision"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* Strategic Association with Viraj Projects */}
      <section className="py-20 lg:py-28 bg-white border-t border-[#D8D2C6]">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
          <div className="max-w-3xl mb-12">
            <p className="text-xs uppercase tracking-[0.22em] text-[#B9974F] mb-3">
              {VIRAJ_PROJECTS_CREDENTIALS.subheading}
            </p>
            <h2 className="font-editorial text-4xl lg:text-5xl text-[#17211E] leading-[1.1]">
              {VIRAJ_PROJECTS_CREDENTIALS.heading}
            </h2>
            <p className="mt-4 text-sm lg:text-base text-[#77776E] leading-relaxed">
              {VIRAJ_PROJECTS_CREDENTIALS.disclaimer}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
            <div className="border border-[#D8D2C6] bg-[#F5F2EA] p-7">
              <p className="font-editorial text-4xl text-[#17211E]">
                {VIRAJ_PROJECTS_CREDENTIALS.established}
              </p>
              <p className="text-xs uppercase tracking-[0.14em] text-[#77776E] mt-2">
                Year Viraj Projects Established
              </p>
            </div>
            <div className="border border-[#D8D2C6] bg-[#F5F2EA] p-7">
              <p className="font-editorial text-4xl text-[#17211E]">75+</p>
              <p className="text-xs uppercase tracking-[0.14em] text-[#77776E] mt-2">
                Projects Undertaken &amp; Completed
              </p>
            </div>
            <div className="border border-[#D8D2C6] bg-[#F5F2EA] p-7">
              <p className="font-editorial text-2xl text-[#17211E]">
                Multi-Sector Exposure
              </p>
              <p className="text-xs text-[#77776E] mt-2 leading-relaxed">
                {VIRAJ_PROJECTS_CREDENTIALS.exposure}
              </p>
            </div>
          </div>

          <div className="border border-[#D8D2C6] divide-y divide-[#D8D2C6]">
            {VIRAJ_PROJECTS_CREDENTIALS.selectedExamples.map((item) => (
              <div
                key={item.name}
                className="p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
              >
                <div>
                  <h3 className="font-editorial text-2xl text-[#17211E]">
                    {item.name}
                  </h3>
                  <p className="text-xs text-[#77776E] mt-0.5">{item.sector}</p>
                </div>
                <span className="text-xs uppercase tracking-[0.14em] text-[#17211E] bg-[#F5F2EA] px-3 py-1.5 border border-[#D8D2C6] self-start sm:self-center">
                  {item.location}
                </span>
              </div>
            ))}
          </div>

          <div className="mt-10">
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#17211E] text-[#F5F2EA] text-xs uppercase tracking-[0.14em] hover:bg-[#26332E]"
            >
              View ANV REEALTY Project Portfolio
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
