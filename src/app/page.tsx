import Link from "next/link";
import {
  ArrowRight,
  Building2,
  Check,
  MapPin,
  Phone,
  ShieldCheck,
} from "lucide-react";
import { HeroSection } from "@/components/home/HeroSection";
import { LifecycleSection } from "@/components/home/LifecycleSection";
import { BusinessVerticalsSection } from "@/components/home/BusinessVerticalsSection";
import { PinnedGallerySection } from "@/components/home/PinnedGallerySection";
import { ParallaxBandSection } from "@/components/home/ParallaxBandSection";
import { GlobalScrollChoreography } from "@/components/animations/GlobalScrollChoreography";
import { InvestorEnquiryForm } from "@/components/forms/InvestorEnquiryForm";
import { ContactEnquiryForm } from "@/components/forms/ContactEnquiryForm";
import {
  COMPANY_INFO,
  INVESTOR_CORRIDOR_JOURNEY,
  VIRAJ_PROJECTS_CREDENTIALS,
} from "@/lib/data";

const INVESTMENT_MODELS = [
  {
    code: "A",
    title: "Project Equity Participation",
    desc: "Investments in selected ongoing and upcoming developments alongside aligned development teams.",
  },
  {
    code: "B",
    title: "Bulk Inventory Acquisition",
    desc: "Negotiated wholesale acquisition of multiple residential or commercial units at attractive entry terms.",
  },
  {
    code: "C",
    title: "Early-Stage Participation",
    desc: "Participation at land acquisition, conceptualisation, pre-launch and construction stages, subject to applicable regulations.",
  },
  {
    code: "D",
    title: "Land Investment",
    desc: "Strategic land acquisition, contiguous aggregation, land banking, and structured divestment.",
  },
  {
    code: "E",
    title: "Barter-Based Acquisitions",
    desc: "Property inventory acquired against agreed construction services, project execution, or building materials.",
  },
  {
    code: "F",
    title: "Completed Inventory",
    desc: "Acquisition of ready inventory for strategic resale, institutional rental yield, or long-term holding.",
  },
];

const WHY_INVEST_IN_OUR_PROPERTY = [
  "Verified title diligence and legal transparency across high-conviction Pune, Mumbai & Dubai corridors",
  "Early-stage and wholesale bulk entry pricing below standard retail market benchmarks",
  "Execution confidence backed by Viraj Projects' 30+ year civil and infrastructure pedigree",
  "Diversified asset exposure across residential, Grade-A commercial, industrial, healthcare, and land",
  "Structured exit flexibility across retail resale, institutional leasing, or project-level monetisation",
];

const WHY_WE_INVEST = [
  "Disciplined land economics, feasibility underwriting, and micro-market demand conviction",
  "Direct developer, landowner, and contractor relationships enabling off-market deal sourcing",
  "Capital efficiency through barter-linked construction services and bulk inventory aggregation",
  "End-to-end execution control from land assembly and approvals through delivery",
  "Aligned balance-sheet participation—investing alongside our co-investors and partners",
];

export default function HomePage() {
  return (
    <>
      <GlobalScrollChoreography />
      {/* SECTION 1 — HERO */}
      <HeroSection />

      {/* SECTION 2 — INVESTMENT FIRST: WHY INVEST & STRUCTURED MODELS */}
      <section
        id="investment"
        className="py-16 sm:py-24 lg:py-32 bg-[#26332E] text-[#F5F2EA]"
      >
        <div className="max-w-[1440px] mx-auto px-5 sm:px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end mb-12 lg:mb-16">
            <div data-anim="from-left" className="lg:col-span-7">
              <p className="text-xs uppercase tracking-[0.24em] text-[#B9974F] mb-3">
                Investment First • Capital &amp; Aggregation Strategy
              </p>
              <h2 className="font-editorial text-4xl lg:text-5xl text-white leading-[1.1]">
                Strategic Capital. Attractive Entry. Real Estate Value.
              </h2>
            </div>
            <div data-anim="from-right" className="lg:col-span-5">
              <p className="text-sm text-[#D8D2C6]/85 leading-relaxed">
                ANV REEALTY leads with disciplined capital allocation—combining
                institutional underwriting with direct development and inventory
                aggregation across six structured participation models.
              </p>
            </div>
          </div>

          {/* Why Invest in Our Property vs Why We Invest */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 mb-12 lg:mb-16">
            <div
              data-anim="from-left"
              className="border border-[#B9974F]/40 bg-[#17211E] p-7 lg:p-9 space-y-5"
            >
              <div>
                <p className="text-[11px] uppercase tracking-[0.2em] text-[#B9974F] mb-2">
                  For Co-Investors &amp; Property Buyers
                </p>
                <h3 className="font-editorial text-2xl sm:text-3xl text-white">
                  Why Invest in Our Properties
                </h3>
              </div>
              <ul className="space-y-3 text-sm text-[#D8D2C6]/85">
                {WHY_INVEST_IN_OUR_PROPERTY.map((point) => (
                  <li key={point} className="flex items-start gap-3">
                    <Check className="w-4 h-4 text-[#B9974F] shrink-0 mt-1" />
                    <span className="leading-relaxed">{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div
              data-anim="from-right"
              className="border border-[#D8D2C6]/20 bg-[#17211E]/75 p-7 lg:p-9 space-y-5"
            >
              <div>
                <p className="text-[11px] uppercase tracking-[0.2em] text-[#B9974F] mb-2">
                  Our Capital &amp; Underwriting Thesis
                </p>
                <h3 className="font-editorial text-2xl sm:text-3xl text-white">
                  Why We Invest
                </h3>
              </div>
              <ul className="space-y-3 text-sm text-[#D8D2C6]/85">
                {WHY_WE_INVEST.map((point) => (
                  <li key={point} className="flex items-start gap-3">
                    <Check className="w-4 h-4 text-[#B9974F] shrink-0 mt-1" />
                    <span className="leading-relaxed">{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div
            data-anim="stagger-grid"
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {INVESTMENT_MODELS.map((model) => (
              <div
                key={model.code}
                className="border border-[#D8D2C6]/20 bg-[#17211E]/75 p-7 lg:p-8"
              >
                <span className="inline-flex items-center justify-center w-8 h-8 border border-[#B9974F]/60 text-xs font-semibold text-[#B9974F] mb-5">
                  {model.code}
                </span>
                <h3 className="font-editorial text-2xl text-white mb-3">
                  {model.title}
                </h3>
                <p className="text-sm text-[#D8D2C6]/80 leading-relaxed">
                  {model.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 3 — ANV INVESTOR CORRIDOR */}
      <section
        id="investor-corridor"
        className="py-16 sm:py-24 lg:py-32 bg-[#17211E] text-[#F5F2EA]"
      >
        <div className="max-w-[1440px] mx-auto px-5 sm:px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mb-16">
            <div data-anim="from-left" className="lg:col-span-6 space-y-6">
              <p className="text-xs uppercase tracking-[0.24em] text-[#B9974F]">
                ANV Investor Corridor
              </p>
              <h2 className="font-editorial text-4xl sm:text-5xl lg:text-6xl text-white leading-[1.06]">
                Invest Together.
                <br />
                Develop Together.
                <br />
                <span className="italic text-[#B9974F]">Grow Together.</span>
              </h2>
              <p className="text-base text-[#D8D2C6]/85 leading-relaxed max-w-xl">
                ANV Investor Corridor connects investors with selected real
                estate development and investment opportunities through
                project-specific participation models alongside ANV REEALTY.
              </p>
            </div>

            {/* Investor Enquiry Form Card */}
            <div
              data-anim="from-right"
              className="lg:col-span-6 border border-[#D8D2C6]/20 bg-[#26332E]/50 p-7 lg:p-10"
            >
              <div className="flex items-center justify-between gap-4 border-b border-[#D8D2C6]/15 pb-5 mb-6">
                <div>
                  <h3 className="font-editorial text-2xl lg:text-3xl text-white">
                    Explore Investment Opportunities
                  </h3>
                  <p className="text-xs text-[#D8D2C6]/75 mt-1">
                    Submit your profile for project-specific mandate briefings.
                  </p>
                </div>
                <ShieldCheck className="w-6 h-6 text-[#B9974F] shrink-0" />
              </div>
              <InvestorEnquiryForm dark />
            </div>
          </div>

          {/* How It Works 7-Step Journey */}
          <div className="border-t border-[#D8D2C6]/15 pt-14">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
              <div>
                <p className="text-xs uppercase tracking-[0.22em] text-[#B9974F] mb-2">
                  Participation Process
                </p>
                <h3 className="font-editorial text-3xl text-white">
                  How ANV Investor Corridor Works
                </h3>
              </div>
              <Link
                href="/investor-corridor"
                className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-[#B9974F] hover:text-white"
              >
                Full Investor Corridor Desk
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div
              data-anim="stagger-grid"
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-7 gap-4"
            >
              {INVESTOR_CORRIDOR_JOURNEY.map((j) => (
                <div
                  key={j.step}
                  className="border border-[#D8D2C6]/15 bg-[#26332E]/40 p-5"
                >
                  <span className="text-xs font-semibold text-[#B9974F] tabular-nums-clean">
                    {j.step}
                  </span>
                  <h4 className="font-editorial text-lg text-white mt-2 mb-2 leading-snug">
                    {j.title}
                  </h4>
                  <p className="text-[11px] text-[#D8D2C6]/75 leading-relaxed">
                    {j.description}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-10 p-5 border border-[#D8D2C6]/15 bg-[#17211E] text-xs text-[#D8D2C6]/70 leading-relaxed">
              <strong>Regulatory &amp; Investment Disclaimer:</strong> Nothing on
              this website constitutes an offer to the public, solicitation of
              deposits, or a guarantee of returns, fixed yields, or assured
              profits. Indicative amount ranges represent internal
              business-planning segments only. All participation models are
              project-specific, privately structured, and subject to formal due
              diligence, applicable regulatory frameworks, and legal review.
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4 — BUYER & PROPERTY VERTICALS */}
      <BusinessVerticalsSection />

      {/* SECTION 5 — FEATURED PROPERTIES & PORTFOLIO */}
      <PinnedGallerySection />

      {/* SECTION 6 — REAL ESTATE LIFECYCLE */}
      <LifecycleSection />

      {/* STRATEGIC ASSOCIATION WITH VIRAJ PROJECTS */}
      <section className="py-24 lg:py-32 bg-[#F5F2EA]">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
          <div className="border border-[#D8D2C6] bg-white p-8 lg:p-14">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
              <div data-anim="from-left" className="lg:col-span-5 space-y-5">
                <p className="text-xs uppercase tracking-[0.24em] text-[#B9974F]">
                  {VIRAJ_PROJECTS_CREDENTIALS.subheading}
                </p>
                <h2 className="font-editorial text-4xl lg:text-5xl text-[#17211E] leading-[1.1]">
                  {VIRAJ_PROJECTS_CREDENTIALS.heading}
                </h2>
                <p className="text-sm text-[#77776E] leading-relaxed">
                  ANV REEALTY benefits from a management-level strategic
                  association with <strong>Viraj Projects</strong>, bringing
                  decades of civil contracting and large-scale execution insight
                  into development underwriting.
                </p>

                <div className="grid grid-cols-2 gap-4 pt-3">
                  <div className="border border-[#D8D2C6] p-4 bg-[#F5F2EA]">
                    <p className="font-editorial text-3xl text-[#17211E] tabular-nums-clean">
                      {VIRAJ_PROJECTS_CREDENTIALS.established}
                    </p>
                    <p className="text-[11px] uppercase tracking-[0.14em] text-[#77776E] mt-1">
                      Viraj Projects Established
                    </p>
                  </div>
                  <div className="border border-[#D8D2C6] p-4 bg-[#F5F2EA]">
                    <p className="font-editorial text-3xl text-[#17211E] tabular-nums-clean">
                      75+
                    </p>
                    <p className="text-[11px] uppercase tracking-[0.14em] text-[#77776E] mt-1">
                      Projects Executed
                    </p>
                  </div>
                </div>

                <p className="text-xs text-[#77776E] leading-relaxed border-l-2 border-[#B9974F] pl-4">
                  {VIRAJ_PROJECTS_CREDENTIALS.disclaimer}
                </p>
              </div>

              <div data-anim="from-right" className="lg:col-span-7">
                <p className="text-xs uppercase tracking-[0.18em] text-[#77776E] mb-4">
                  Selected Examples from Viraj Projects&apos; Execution
                  Portfolio
                </p>
                <div
                  data-anim="stagger-grid"
                  className="divide-y divide-[#D8D2C6] border-y border-[#D8D2C6]"
                >
                  {VIRAJ_PROJECTS_CREDENTIALS.selectedExamples.map((ex) => (
                    <div
                      key={ex.name}
                      className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                    >
                      <div>
                        <p className="font-editorial text-xl text-[#17211E]">
                          {ex.name}
                        </p>
                        <p className="text-xs text-[#77776E]">{ex.sector}</p>
                      </div>
                      <span className="text-xs uppercase tracking-[0.12em] text-[#17211E] bg-[#F5F2EA] px-3 py-1 border border-[#D8D2C6] self-start sm:self-center">
                        {ex.location}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FULL-WIDTH PARALLAX PHOTO BAND */}
      <ParallaxBandSection />

      {/* SECTION 14 — CONTACT */}
      <section id="contact" className="py-24 lg:py-32 bg-[#F5F2EA]">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div data-anim="from-left" className="lg:col-span-5 space-y-8">
            <div>
              <p className="text-xs uppercase tracking-[0.24em] text-[#B9974F] mb-3">
                Connect With Us
              </p>
              <h2 className="font-editorial text-4xl lg:text-5xl text-[#17211E] leading-[1.1]">
                Corporate Office &amp; Enquiries
              </h2>
            </div>

            <div className="space-y-5 text-sm text-[#242824] border-t border-[#D8D2C6] pt-6">
              <div className="flex items-start gap-3.5">
                <Building2 className="w-5 h-5 text-[#B9974F] shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-[#17211E]">
                    {COMPANY_INFO.name}
                  </p>
                  <p className="text-[#77776E] mt-1 leading-relaxed">
                    {COMPANY_INFO.address.line1}
                    <br />
                    {COMPANY_INFO.address.line2}
                    <br />
                    {COMPANY_INFO.address.cityStateCountry}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3.5">
                <Phone className="w-5 h-5 text-[#B9974F] shrink-0" />
                <a
                  href={COMPANY_INFO.phoneHref}
                  className="font-medium hover:text-[#B9974F] tabular-nums-clean"
                >
                  {COMPANY_INFO.phone}
                </a>
              </div>

              <div className="flex items-center gap-3.5">
                <MapPin className="w-5 h-5 text-[#B9974F] shrink-0" />
                <span>Sadhu Vaswani Chowk, Pune</span>
              </div>
            </div>

            <div className="flex flex-wrap gap-3">
              <a
                href={COMPANY_INFO.phoneHref}
                className="px-6 py-3 bg-[#17211E] text-[#F5F2EA] text-xs uppercase tracking-[0.14em] hover:bg-[#26332E]"
              >
                Call Corporate Desk
              </a>
              <a
                href={COMPANY_INFO.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 border border-[#17211E] text-[#17211E] text-xs uppercase tracking-[0.14em] hover:bg-[#17211E] hover:text-[#F5F2EA] transition-colors"
              >
                WhatsApp Connect
              </a>
            </div>

            {/* Embedded Pune Office Map */}
            <div className="border border-[#D8D2C6] bg-white h-56 overflow-hidden">
              <iframe
                title="ANV REEALTY Office Location — Sadhu Vaswani Chowk, Pune"
                src="https://www.google.com/maps?q=Bramha+Boulevard+Towers+Sadhu+Vaswani+Chowk+Pune&output=embed"
                className="w-full h-full border-0 grayscale contrast-95"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          <div
            data-anim="from-right"
            className="lg:col-span-7 border border-[#D8D2C6] bg-white p-8 lg:p-12"
          >
            <h3 className="font-editorial text-3xl text-[#17211E] mb-2">
              Direct Enquiry
            </h3>
            <p className="text-sm text-[#77776E] mb-8">
              Share your mandate or enquiry and our leadership team will respond
              promptly.
            </p>
            <ContactEnquiryForm />
          </div>
        </div>
      </section>
    </>
  );
}
