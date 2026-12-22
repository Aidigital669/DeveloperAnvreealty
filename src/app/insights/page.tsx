import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageHero } from "@/components/ui/PageHero";
import { INITIAL_INSIGHTS } from "@/lib/data";
import { ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Insights & Perspectives",
  description:
    "Editorial perspectives on integrated real estate development, bulk and barter asset aggregation, industrial parks, and healthcare infrastructure.",
};

export default function InsightsPage() {
  return (
    <>
      <PageHero
        eyebrow="Editorial & Research"
        title="Insights & Perspectives"
        subtitle="Research-led commentary on Pune real estate development, structured capital, asset aggregation, and specialised infrastructure."
        imageUrl="/images/about-architecture.jpg"
      />

      <section className="py-20 lg:py-28 bg-[#F5F2EA]">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12 grid grid-cols-1 md:grid-cols-3 gap-8">
          {INITIAL_INSIGHTS.map((article) => (
            <Link
              key={article.slug}
              href={`/insights/${article.slug}`}
              className="group border border-[#D8D2C6] bg-white flex flex-col justify-between hover:border-[#17211E] transition-colors"
            >
              <div>
                <div className="relative h-56 overflow-hidden bg-[#17211E]">
                  <Image
                    src={article.imageUrl}
                    alt={article.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="p-7">
                  <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.16em] text-[#B9974F] mb-3">
                    <span>{article.category}</span>
                    <span>{article.readTime}</span>
                  </div>
                  <h2 className="font-editorial text-2xl text-[#17211E] leading-snug mb-3">
                    {article.title}
                  </h2>
                  <p className="text-sm text-[#77776E] leading-relaxed">
                    {article.excerpt}
                  </p>
                </div>
              </div>
              <div className="px-7 pb-7 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#17211E] group-hover:text-[#B9974F]">
                <span>Read Perspective</span>
                <ArrowRight className="w-4 h-4" />
              </div>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
