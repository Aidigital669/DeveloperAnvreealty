import Image from "next/image";
import Link from "next/link";
import { COMPANY_INFO } from "@/lib/data";
import { ArrowUpRight, Phone, MapPin, Globe } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-[#17211E] text-[#F5F2EA] border-t border-[#D8D2C6]/15">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12 pt-16 pb-24 lg:pt-20 lg:pb-24">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-14 border-b border-[#D8D2C6]/15">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <Link href="/" className="inline-block">
              <Image
                src="/LogoAnv-original.png"
                alt="ANV REEALTY"
                width={200}
                height={64}
                className="h-12 w-auto object-contain"
              />
            </Link>
            <p className="text-xs uppercase tracking-[0.2em] text-[#B29432]">
              Pune, Maharashtra, India
            </p>
            <p className="text-sm text-[#D8D2C6]/85 leading-relaxed max-w-sm">
              {COMPANY_INFO.positioning}. Participating across real estate
              development, strategic investments, asset aggregation, and
              long-term partnerships.
            </p>
            <p className="font-editorial italic text-lg text-[#B29432]">
              {COMPANY_INFO.tagline}
            </p>
          </div>

          {/* Business Verticals */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-xs uppercase tracking-[0.18em] text-[#B9974F]">
              Business Verticals
            </h3>
            <ul className="space-y-2.5 text-sm text-[#D8D2C6]/80">
              <li>
                <Link href="/business/development" className="hover:text-white transition-colors">
                  Real Estate Development
                </Link>
              </li>
              <li>
                <Link href="/business/investments" className="hover:text-white transition-colors">
                  Strategic Equity Investments
                </Link>
              </li>
              <li>
                <Link href="/business/asset-aggregation" className="hover:text-white transition-colors">
                  Bulk &amp; Barter Asset Aggregation
                </Link>
              </li>
              <li>
                <Link href="/industrial-logistics" className="hover:text-white transition-colors">
                  Industrial &amp; Logistics Parks
                </Link>
              </li>
              <li>
                <Link href="/healthcare-real-estate" className="hover:text-white transition-colors">
                  Healthcare Real Estate
                </Link>
              </li>
              <li>
                <Link href="/redevelopment" className="hover:text-white transition-colors">
                  Urban Redevelopment
                </Link>
              </li>
              <li>
                <Link href="/land-plotting" className="hover:text-white transition-colors">
                  Land &amp; Plotting Initiatives
                </Link>
              </li>
            </ul>
          </div>

          {/* Corporate & Investor Corridor */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-xs uppercase tracking-[0.18em] text-[#B9974F]">
              Enterprise
            </h3>
            <ul className="space-y-2.5 text-sm text-[#D8D2C6]/80">
              <li>
                <Link href="/about" className="hover:text-white transition-colors">
                  About ANV REEALTY
                </Link>
              </li>
              <li>
                <Link href="/projects" className="hover:text-white transition-colors">
                  Project Portfolio
                </Link>
              </li>
              <li>
                <Link href="/investor-corridor" className="hover:text-white transition-colors">
                  ANV Investor Corridor
                </Link>
              </li>
              <li>
                <Link href="/partnerships" className="hover:text-white transition-colors">
                  Strategic Partnerships
                </Link>
              </li>
              <li>
                <Link href="/insights" className="hover:text-white transition-colors">
                  Insights &amp; Perspectives
                </Link>
              </li>
              <li>
                <Link href="/admin" className="hover:text-white transition-colors">
                  Admin Portal
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Information */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-xs uppercase tracking-[0.18em] text-[#B9974F]">
              Corporate Office
            </h3>
            <div className="space-y-3 text-sm text-[#D8D2C6]/85">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#B9974F] shrink-0 mt-1" />
                <p className="leading-relaxed">
                  {COMPANY_INFO.address.line1}
                  <br />
                  {COMPANY_INFO.address.line2}
                  <br />
                  {COMPANY_INFO.address.cityStateCountry}
                </p>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-[#B9974F] shrink-0" />
                <a
                  href={COMPANY_INFO.phoneHref}
                  className="hover:text-white transition-colors tabular-nums-clean"
                >
                  {COMPANY_INFO.phone}
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Globe className="w-4 h-4 text-[#B9974F] shrink-0" />
                <a
                  href={COMPANY_INFO.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  www.anvreealty.com
                </a>
              </div>
            </div>
            <div className="pt-2 flex flex-wrap gap-3">
              <Link
                href="/contact"
                className="inline-flex items-center gap-1.5 px-4 py-2 border border-[#B9974F]/60 text-xs uppercase tracking-[0.12em] text-[#B9974F] hover:bg-[#B9974F] hover:text-[#17211E] transition-colors"
              >
                Schedule a Meeting
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
              <a
                href={COMPANY_INFO.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 border border-[#D8D2C6]/25 text-xs uppercase tracking-[0.12em] text-[#F5F2EA] hover:border-[#B9974F] transition-colors"
              >
                WhatsApp
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="pt-8 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 text-xs text-[#D8D2C6]/65">
          <p>
            © {new Date().getFullYear()} {COMPANY_INFO.name}. All rights reserved.{" "}
            <span className="hidden sm:inline">
              | {COMPANY_INFO.descriptor}
            </span>
          </p>
          <div className="flex flex-wrap items-center gap-6">
            <Link
              href="/legal/privacy-policy"
              className="hover:text-[#F5F2EA] transition-colors"
            >
              Privacy Policy
            </Link>
            <Link
              href="/legal/terms"
              className="hover:text-[#F5F2EA] transition-colors"
            >
              Terms &amp; Conditions
            </Link>
            <Link
              href="/legal/investment-disclaimer"
              className="hover:text-[#F5F2EA] transition-colors"
            >
              Investment Disclaimer
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
