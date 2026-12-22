import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageHero } from "@/components/ui/PageHero";
import { ArrowRight, Check } from "lucide-react";

export const metadata: Metadata = {
  title: "Healthcare Real Estate",
  description:
    "Hospital development, multispeciality hospital buildings, medical centres, diagnostic facilities, and built-to-suit healthcare infrastructure.",
};

export default function HealthcareRealEstatePage() {
  return (
    <>
      <PageHero
        eyebrow="Sector Vertical • Healthcare Real Estate"
        title="Creating Spaces for Healthcare Infrastructure"
        subtitle="Purpose-built hospital buildings, medical centres, diagnostic hubs, and leased clinical premises developed in partnership with qualified healthcare operators."
        imageUrl="/images/project-healthcare.jpg"
        primaryCta={{
          label: "Connect With Our Healthcare Desk",
          href: "/contact",
        }}
      />

      <section className="py-20 lg:py-28 bg-[#F5F2EA]">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 relative h-96 lg:h-[480px] border border-[#D8D2C6] overflow-hidden">
            <Image
              src="/images/project-healthcare.jpg"
              alt="Healthcare Real Estate Building"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
          <div className="lg:col-span-6 space-y-6">
            <h2 className="font-editorial text-4xl text-[#17211E]">
              Dedicated Real Estate for Clinical Operators
            </h2>
            <p className="text-base text-[#77776E] leading-relaxed">
              Modern healthcare delivery requires compliant floor plates,
              high-capacity MEP services, medical gas zoning, and accessible
              patient drop-offs. ANV REEALTY delivers the physical real estate
              asset while qualified medical operators manage clinical care.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-[#242824]">
              {[
                "Hospital Development",
                "Multispeciality Hospital Buildings",
                "Medical Centres",
                "Diagnostic Facilities",
                "Healthcare Premises on Lease",
                "Built-to-Suit Hospital Infrastructure",
              ].map((item) => (
                <div key={item} className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-[#B9974F] shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
            <div className="p-5 border-l-2 border-[#B9974F] bg-white text-xs text-[#242824]/85 leading-relaxed">
              <strong>Operational Distinction:</strong> ANV REEALTY&apos;s role
              is strictly confined to real estate development, asset
              structuring, and investment. All clinical, medical, and hospital
              operations are undertaken independently by appropriately
              qualified healthcare operators.
            </div>
            <Link
              href="/partnerships?type=Healthcare%20Operator"
              className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#17211E] text-[#F5F2EA] text-xs uppercase tracking-[0.14em]"
            >
              Healthcare Operator Partnership
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
