import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageHero } from "@/components/ui/PageHero";
import { BUSINESS_VERTICALS } from "@/lib/data";
import { ArrowUpRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Our Business",
  description:
    "Explore ANV REEALTY's integrated business verticals across real estate development, strategic equity investments, asset aggregation, industrial parks, and healthcare real estate.",
};

export default function BusinessPage() {
  return (
    <>
      <PageHero
        eyebrow="Integrated Business Architecture"
        title="Participating Across Every Stage of Real Estate Value Creation"
        subtitle="From land sourcing and urban redevelopment to bulk inventory acquisition, industrial parks, and healthcare infrastructure."
        imageUrl="/images/project-commercial.jpg"
        primaryCta={{
          label: "Explore Investor Corridor",
          href: "/investor-corridor",
        }}
      />

      <section className="py-20 lg:py-28 bg-[#F5F2EA]">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {BUSINESS_VERTICALS.map((v) => (
              <Link
                key={v.slug}
                href={v.href}
                className="group border border-[#D8D2C6] bg-white flex flex-col justify-between hover:border-[#17211E] transition-colors"
              >
                <div>
                  <div className="relative h-56 overflow-hidden bg-[#17211E]">
                    <Image
                      src={v.imageUrl}
                      alt={v.title}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-7">
                    <p className="text-[11px] uppercase tracking-[0.18em] text-[#B9974F] mb-2">
                      {v.subtitle}
                    </p>
                    <h2 className="font-editorial text-2xl text-[#17211E] mb-3">
                      {v.title}
                    </h2>
                    <p className="text-sm text-[#77776E] leading-relaxed">
                      {v.description}
                    </p>
                  </div>
                </div>
                <div className="px-7 pb-7 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#17211E] group-hover:text-[#B9974F]">
                  <span>Explore Vertical</span>
                  <ArrowUpRight className="w-4 h-4" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
