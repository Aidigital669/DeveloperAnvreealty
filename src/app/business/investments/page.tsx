import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/ui/PageHero";
import { ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Strategic Investments",
  description:
    "Project equity participation, early-stage real estate investments, and land investment strategies at ANV REEALTY.",
};

export default function InvestmentsPage() {
  return (
    <>
      <PageHero
        eyebrow="Business Vertical • Investments"
        title="Strategic Capital & Project-Level Participation"
        subtitle="Participating in selected ongoing and upcoming developments across land acquisition, conceptualisation, and construction stages."
        imageUrl="/images/investor-corridor.jpg"
        primaryCta={{
          label: "Explore Investor Corridor",
          href: "/investor-corridor",
        }}
      />

      <section className="py-20 lg:py-28 bg-[#F5F2EA]">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                title: "Project Equity Participation",
                desc: "Targeted equity capital deployed into vetted residential, commercial, and mixed-use projects with clear governance.",
              },
              {
                title: "Early-Stage Participation",
                desc: "Participation at land acquisition, conceptualisation, pre-launch, and construction phases, subject to applicable regulations.",
              },
              {
                title: "Land & Specialised Assets",
                desc: "Structured land banking, plotted initiatives, industrial parks, and healthcare real estate investments.",
              },
            ].map((card) => (
              <div
                key={card.title}
                className="border border-[#D8D2C6] bg-white p-8"
              >
                <h2 className="font-editorial text-2xl text-[#17211E] mb-3">
                  {card.title}
                </h2>
                <p className="text-sm text-[#77776E] leading-relaxed">
                  {card.desc}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-10 p-6 border border-[#D8D2C6] bg-white text-xs text-[#77776E] leading-relaxed">
            <strong>Regulatory Note:</strong> All investment participation is
            project-specific, privately structured, and subject to applicable
            regulatory and legal review. ANV REEALTY does not publish guaranteed
            returns or assured yields.
          </div>

          <div className="mt-8">
            <Link
              href="/investor-corridor"
              className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#17211E] text-[#F5F2EA] text-xs uppercase tracking-[0.14em]"
            >
              Proceed to ANV Investor Corridor
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
