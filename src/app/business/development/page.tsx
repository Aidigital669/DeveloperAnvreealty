import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageHero } from "@/components/ui/PageHero";
import { ArrowRight, Check } from "lucide-react";

export const metadata: Metadata = {
  title: "Real Estate Development",
  description:
    "Residential apartments, commercial offices, mixed-use developments, and construction project management by ANV REEALTY.",
};

export default function DevelopmentPage() {
  return (
    <>
      <PageHero
        eyebrow="Business Vertical • Development"
        title="Disciplined Urban Development & Execution Governance"
        subtitle="Conceiving, structuring, and delivering residential, commercial, and mixed-use developments across Pune's high-conviction corridors."
        imageUrl="/images/project-residential.jpg"
        primaryCta={{ label: "View Active Projects", href: "/projects" }}
      />

      <section className="py-20 lg:py-28 bg-[#F5F2EA]">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <h2 className="font-editorial text-4xl text-[#17211E]">
              End-to-End Development Capabilities
            </h2>
            <p className="text-base text-[#77776E] leading-relaxed">
              Our development team manages land feasibility, architectural
              coordination, statutory approvals, cost engineering, and on-site
              construction execution—ensuring every asset is built for long-term
              structural and commercial resilience.
            </p>
            <ul className="space-y-3 text-sm text-[#242824]">
              {[
                "Residential Apartments & Premium Urban Housing",
                "Commercial Office & Retail Mixed-Use Developments",
                "Joint Development Agreements (JDA) with Landowners",
                "Construction & Project Management Oversight",
                "Quality Assurance, Billing Control & Schedule Governance",
              ].map((item) => (
                <li key={item} className="flex items-center gap-3">
                  <Check className="w-4 h-4 text-[#B9974F] shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#17211E] text-[#F5F2EA] text-xs uppercase tracking-[0.14em]"
            >
              Discuss a Development Mandate
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="lg:col-span-6 relative h-96 lg:h-[460px] border border-[#D8D2C6] overflow-hidden">
            <Image
              src="/images/hero-architecture.jpg"
              alt="ANV REEALTY Development"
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
