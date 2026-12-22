import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface PageHeroProps {
  eyebrow: string;
  title: string;
  subtitle: string;
  imageUrl?: string;
  primaryCta?: { label: string; href: string };
}

export function PageHero({
  eyebrow,
  title,
  subtitle,
  imageUrl = "/images/about-architecture.jpg",
  primaryCta,
}: PageHeroProps) {
  return (
    <section className="relative bg-[#17211E] text-[#F5F2EA] pt-36 pb-20 lg:pt-44 lg:pb-28 overflow-hidden">
      <div className="absolute inset-0 opacity-25">
        <Image
          src={imageUrl}
          alt={title}
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#17211E]/85 via-[#17211E]/75 to-[#17211E]" />
      </div>

      <div className="relative z-10 max-w-[1440px] mx-auto px-6 lg:px-12">
        <p className="text-xs uppercase tracking-[0.24em] text-[#B9974F] mb-5">
          {eyebrow}
        </p>
        <h1 className="font-editorial text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-normal text-white leading-[1.06] max-w-4xl">
          {title}
        </h1>
        <p className="mt-6 text-base lg:text-lg text-[#D8D2C6]/90 max-w-2xl leading-relaxed">
          {subtitle}
        </p>
        {primaryCta && (
          <div className="mt-9">
            <Link
              href={primaryCta.href}
              className="inline-flex items-center gap-2.5 px-6 py-3.5 bg-[#B9974F] text-[#17211E] text-xs font-semibold uppercase tracking-[0.14em] hover:bg-[#cbb06e] transition-colors"
            >
              {primaryCta.label}
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
