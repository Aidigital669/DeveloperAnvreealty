import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  MapPin,
  Phone,
  ShieldCheck,
  Check,
} from "lucide-react";
import { HeroSection } from "@/components/home/HeroSection";
import { LifecycleSection } from "@/components/home/LifecycleSection";
import { BusinessVerticalsSection } from "@/components/home/BusinessVerticalsSection";
import { PinnedGallerySection } from "@/components/home/PinnedGallerySection";
import { ParallaxBandSection } from "@/components/home/ParallaxBandSection";
import { GlobalScrollChoreography } from "@/components/animations/GlobalScrollChoreography";
import { RevealLines, RevealFade } from "@/components/ui/RevealText";
import { InvestorEnquiryForm } from "@/components/forms/InvestorEnquiryForm";
import { ContactEnquiryForm } from "@/components/forms/ContactEnquiryForm";
import {
  COMPANY_INFO,
  INVESTOR_CORRIDOR_JOURNEY,
  PARTNER_TYPES,
  VIRAJ_PROJECTS_CREDENTIALS,
} from "@/lib/data";

const INTRO_CAPABILITIES = [
  {
    title: "Development",
    desc: "Residential, commercial, and mixed-use urban developments.",
  },
  {
    title: "Strategic Investments",
    desc: "Disciplined project equity and structured capital participation.",
  },
  {
    title: "Asset Aggregation",
    desc: "Bulk inventory and barter-linked property consolidation.",
  },
  {
    title: "Land Transactions",
    desc: "Land sourcing, title diligence, aggregation, and land banking.",
  },
  {
    title: "Industrial Development",
    desc: "Warehousing, logistics parks, and built-to-suit facilities.",
  },
  {
    title: "Healthcare Real Estate",
    desc: "Purpose-built hospital and diagnostic real estate assets.",
  },
  {
    title: "Construction Management",
    desc: "Engineering governance, contracting, and execution control.",
  },
  {
    title: "Investor Corridor",
    desc: "Structured project-specific co-investment opportunities.",
  },
];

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

const WHY_ANV_ITEMS = [
  "Diversified real estate exposure across residential, commercial, industrial, healthcare, and land",
  "Early-stage opportunity identification across high-conviction Pune micro-markets",
  "Strategic sourcing through direct developer, landowner, and contractor relationships",
  "Active and passive participation models tailored to project requirements",
  "Construction and project management exposure backed by deep execution pedigree",
  "Flexible investment structures including equity, bulk inventory, and barter",
  "Multiple potential monetisation strategies across retail sale, lease, and exit",
  "Partnership-driven business approach grounded in institutional governance",
];

export default function HomePage() {
  return (
    <>
      <GlobalScrollChoreography />
      {/* SECTION 1 — HERO */}
      <HeroSection />

      {/* SECTION 2 — COMPANY INTRODUCTION */}
      <section
        id="capabilities"
        className="py-24 lg:py-32 bg-[#F5F2EA] text-[#242824]"
      >
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <div data-anim="from-left" className="lg:col-span-5 space-y-6">
              <p className="text-xs uppercase tracking-[0.24em] text-[#B9974F]">
                Institutional Perspective
              </p>
              <RevealLines
                lines={[
                  "Beyond Conventional",
                  <span key="l2" className="text-[#77776E]">
                    Real Estate Development
                  </span>,
                ]}
                className="font-editorial text-4xl lg:text-5xl text-[#17211E] leading-[1.08]"
              />
              <RevealFade delay={0.1}>
                <p className="text-base text-[#242824]/85 leading-relaxed">
                  ANV REEALTY participates across the complete real estate
                  lifecycle—from land acquisition and strategic investment to
                  development, construction governance, inventory aggregation, and
                  asset monetisation.
                </p>
              </RevealFade>
              <div
                data-anim="image-reveal"
                className="relative h-72 sm:h-80 w-full overflow-hidden border border-[#D8D2C6]"
              >
                <Image
                  src="/images/about-architecture.jpg"
                  alt="ANV REEALTY Architectural Atrium"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
              </div>
              <Link
                href="/about"
                className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#17211E] hover:text-[#B9974F] transition-colors"
              >
                About ANV REEALTY
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div
              data-anim="stagger-grid"
              className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-px bg-[#D8D2C6] border border-[#D8D2C6]"
            >
              {INTRO_CAPABILITIES.map((cap, idx) => (
                <div
                  key={cap.title}
                  className="bg-[#F5F2EA] p-7 lg:p-8 hover:bg-white transition-colors"
                >
                  <span className="text-[11px] font-semibold tracking-[0.2em] text-[#B9974F] tabular-nums-clean">
                    0{idx + 1}
                  </span>
                  <h3 className="font-editorial text-2xl text-[#17211E] mt-2 mb-2">
                    {cap.title}
                  </h3>
                  <p className="text-sm text-[#77776E] leading-relaxed">
                    {cap.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3 — REAL ESTATE LIFECYCLE */}
      <LifecycleSection />

      {/* SECTION 4 — OUR BUSINESS VERTICALS */}
      <BusinessVerticalsSection />

      {/* SECTION 6 — STRATEGIC INVESTMENTS & ASSET AGGREGATION */}
      <section className="py-24 lg:py-32 bg-[#26332E] text-[#F5F2EA]">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-end mb-16">
            <div data-anim="from-left" className="lg:col-span-7">
              <p className="text-xs uppercase tracking-[0.24em] text-[#B9974F] mb-3">
                Capital &amp; Aggregation Strategy
              </p>
              <h2 className="font-editorial text-4xl lg:text-5xl text-white leading-[1.1]">
                Strategic Capital. Attractive Entry. Real Estate Value.
              </h2>
            </div>
            <div data-anim="from-right" className="lg:col-span-5">
              <p className="text-sm text-[#D8D2C6]/85 leading-relaxed">
                ANV REEALTY combines direct development capabilities with
                disciplined investment and inventory aggregation across six
                structured participation models.
              </p>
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

      {/* PINNED 3D HORIZONTAL PROJECT GALLERY */}
      <PinnedGallerySection />

      {/* SECTION 8 — INDUSTRIAL & LOGISTICS */}
      <section className="py-24 lg:py-32 bg-[#17211E] text-[#F5F2EA]">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div data-anim="from-left" className="lg:col-span-6 space-y-6">
            <p className="text-xs uppercase tracking-[0.24em] text-[#B9974F]">
              Industrial &amp; Logistics Infrastructure
            </p>
            <h2 className="font-editorial text-4xl lg:text-5xl text-white leading-[1.1]">
              Developing Infrastructure for Industry and Growth
            </h2>
            <p className="text-sm lg:text-base text-[#D8D2C6]/85 leading-relaxed">
              We develop and aggregate land for industrial parks, warehousing,
              logistics hubs, factory buildings, and built-to-suit facilities
              across key manufacturing corridors.
            </p>
            <div className="grid grid-cols-2 gap-3 pt-2 text-xs text-[#D8D2C6]">
              {[
                "Industrial Parks",
                "Industrial Land Aggregation",
                "Grade-A Warehousing",
                "Logistics Parks",
                "Factory Buildings",
                "Built-to-Suit Facilities",
              ].map((item) => (
                <div key={item} className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-[#B9974F]" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
            <div className="border border-[#B9974F]/40 bg-[#26332E]/60 p-5">
              <p className="text-[11px] uppercase tracking-[0.16em] text-[#B9974F]">
                Featured Association • Talegaon
              </p>
              <p className="mt-1 text-sm text-white font-medium">
                40-Acre Industrial &amp; Logistics Park — Talegaon, Pune
              </p>
              <p className="mt-1 text-xs text-[#D8D2C6]/75">
                Ongoing association mandate (current status subject to formal
                confirmation).
              </p>
            </div>
            <Link
              href="/industrial-logistics"
              className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#B9974F] text-[#17211E] text-xs font-semibold uppercase tracking-[0.14em] hover:bg-[#cbb06e]"
            >
              Explore Industrial &amp; Logistics
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div
            data-anim="image-reveal"
            className="lg:col-span-6 relative h-96 lg:h-[520px] border border-[#D8D2C6]/20 overflow-hidden"
          >
            <Image
              src="/images/project-industrial.jpg"
              alt="Industrial and Logistics Park Infrastructure"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* SECTION 9 — HEALTHCARE REAL ESTATE */}
      <section className="py-24 lg:py-32 bg-white border-b border-[#D8D2C6]">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div
            data-anim="image-reveal"
            className="lg:col-span-6 relative h-96 lg:h-[500px] border border-[#D8D2C6] overflow-hidden order-2 lg:order-1"
          >
            <Image
              src="/images/project-healthcare.jpg"
              alt="Healthcare Real Estate Infrastructure"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>

          <div
            data-anim="from-right"
            className="lg:col-span-6 space-y-6 order-1 lg:order-2"
          >
            <p className="text-xs uppercase tracking-[0.24em] text-[#B9974F]">
              Specialised Social Infrastructure
            </p>
            <h2 className="font-editorial text-4xl lg:text-5xl text-[#17211E] leading-[1.1]">
              Creating Spaces for Healthcare Infrastructure
            </h2>
            <p className="text-sm lg:text-base text-[#77776E] leading-relaxed">
              ANV REEALTY structures and develops purpose-built healthcare
              premises—enabling medical operators to expand clinical capacity
              without locking up operational capital in land and construction.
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
                <div
                  key={item}
                  className="flex items-center gap-2.5 border-b border-[#D8D2C6]/60 pb-2"
                >
                  <Check className="w-4 h-4 text-[#B9974F] shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
            <div className="p-4 bg-[#F5F2EA] border-l-2 border-[#B9974F] text-xs text-[#242824]/85 leading-relaxed">
              <strong>Role Clarity:</strong> ANV REEALTY&apos;s mandate concerns
              real estate development, structuring, and investment. All clinical
              and medical operations are undertaken independently by
              appropriately qualified healthcare operators.
            </div>
            <Link
              href="/healthcare-real-estate"
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#17211E] hover:text-[#B9974F]"
            >
              Explore Healthcare Real Estate
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* SECTION 10 — STRATEGIC ASSOCIATION WITH VIRAJ PROJECTS */}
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

      {/* SECTION 11 — ANV INVESTOR CORRIDOR */}
      <section
        id="investor-corridor"
        className="py-24 lg:py-32 bg-[#17211E] text-[#F5F2EA]"
      >
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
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

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4">
                <div>
                  <h3 className="text-xs uppercase tracking-[0.16em] text-[#B9974F] mb-3">
                    Investment Categories
                  </h3>
                  <ul className="space-y-1.5 text-xs text-[#D8D2C6]/85">
                    {[
                      "Project Equity Participation",
                      "Bulk Inventory Co-Investment",
                      "Land Investment & Aggregation",
                      "Plotting Project Investments",
                      "Industrial & Logistics Investments",
                      "Healthcare Real Estate Investments",
                      "Redevelopment Investments",
                    ].map((item) => (
                      <li key={item} className="flex items-center gap-2">
                        <span className="w-1 h-1 bg-[#B9974F]" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 className="text-xs uppercase tracking-[0.16em] text-[#B9974F] mb-3">
                    Participation Formats
                  </h3>
                  <ul className="space-y-1.5 text-xs text-[#D8D2C6]/85">
                    {[
                      "Project Equity",
                      "Inventory Co-Acquisition",
                      "Land Co-Investment",
                      "Joint Development",
                      "Rental Asset Acquisition",
                      "Barter-Linked Investments",
                      "Project-Specific SPV Arrangements",
                    ].map((item) => (
                      <li key={item} className="flex items-center gap-2">
                        <span className="w-1 h-1 bg-[#B9974F]" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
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

      {/* SECTION 12 — PARTNERSHIP OPPORTUNITIES */}
      <section className="py-24 lg:py-32 bg-[#F5F2EA]">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
          <div
            data-anim="from-up"
            className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14"
          >
            <div className="max-w-2xl">
              <p className="text-xs uppercase tracking-[0.24em] text-[#B9974F] mb-3">
                Ecosystem Collaboration
              </p>
              <h2 className="font-editorial text-4xl lg:text-5xl text-[#17211E] leading-[1.1]">
                Building Strategic Relationships Across Real Estate
              </h2>
            </div>
            <Link
              href="/partnerships"
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#17211E] hover:text-[#B9974F]"
            >
              Visit Partnerships Desk
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div
            data-anim="stagger-grid"
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {PARTNER_TYPES.map((partner) => (
              <div
                key={partner.title}
                className="border border-[#D8D2C6] bg-white p-7 flex flex-col justify-between hover:border-[#17211E] transition-colors"
              >
                <div>
                  <h3 className="font-editorial text-2xl text-[#17211E] mb-3">
                    {partner.title}
                  </h3>
                  <p className="text-sm text-[#77776E] leading-relaxed mb-6">
                    {partner.description}
                  </p>
                </div>
                <Link
                  href={`/partnerships?type=${encodeURIComponent(
                    partner.enquiryType
                  )}`}
                  className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#17211E] hover:text-[#B9974F]"
                >
                  Partner With Us
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 13 — WHY ANV REEALTY */}
      <section className="py-24 lg:py-32 bg-white border-y border-[#D8D2C6]">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div data-anim="from-left" className="lg:col-span-5 space-y-5">
            <p className="text-xs uppercase tracking-[0.24em] text-[#B9974F]">
              The ANV Advantage
            </p>
            <h2 className="font-editorial text-4xl lg:text-5xl text-[#17211E] leading-[1.1]">
              Why Institutional &amp; Strategic Partners Choose ANV REEALTY
            </h2>
            <p className="text-sm lg:text-base text-[#77776E] leading-relaxed">
              Our integrated structure bridges the gap between physical
              construction execution and disciplined real estate capital
              allocation.
            </p>
          </div>

          <div
            data-anim="stagger-grid"
            className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5"
          >
            {WHY_ANV_ITEMS.map((item, idx) => (
              <div
                key={idx}
                className="border border-[#D8D2C6] bg-[#F5F2EA]/60 p-6 flex items-start gap-4"
              >
                <span className="font-editorial text-2xl text-[#B9974F] leading-none tabular-nums-clean">
                  0{idx + 1}
                </span>
                <p className="text-sm text-[#242824] leading-relaxed">{item}</p>
              </div>
            ))}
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
