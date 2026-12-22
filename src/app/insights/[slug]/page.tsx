import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { INITIAL_INSIGHTS } from "@/lib/data";
import { ArrowLeft } from "lucide-react";

export async function generateStaticParams() {
  return INITIAL_INSIGHTS.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = INITIAL_INSIGHTS.find((a) => a.slug === slug);
  if (!article) return { title: "Insight Not Found" };
  return {
    title: article.title,
    description: article.excerpt,
  };
}

export default async function InsightDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = INITIAL_INSIGHTS.find((a) => a.slug === slug);
  if (!article) notFound();

  return (
    <article className="pt-36 pb-24 bg-[#F5F2EA]">
      <div className="max-w-3xl mx-auto px-6">
        <Link
          href="/insights"
          className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-[#77776E] hover:text-[#17211E] mb-8"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Insights
        </Link>

        <div className="flex items-center gap-4 text-xs uppercase tracking-[0.18em] text-[#B9974F] mb-4">
          <span>{article.category}</span>
          <span>•</span>
          <span>{article.readTime}</span>
        </div>

        <h1 className="font-editorial text-4xl sm:text-5xl text-[#17211E] leading-[1.1] mb-8">
          {article.title}
        </h1>

        <div className="relative h-72 sm:h-96 w-full border border-[#D8D2C6] overflow-hidden mb-10">
          <Image
            src={article.imageUrl}
            alt={article.title}
            fill
            priority
            sizes="(max-width: 768px) 100vw, 768px"
            className="object-cover"
          />
        </div>

        <div className="space-y-6 text-base text-[#242824]/90 leading-relaxed">
          {article.content.map((para, idx) => (
            <p key={idx}>{para}</p>
          ))}
        </div>
      </div>
    </article>
  );
}
