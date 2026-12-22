import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { ContactEnquiryForm } from "@/components/forms/ContactEnquiryForm";
import { COMPANY_INFO } from "@/lib/data";
import { Building2, Phone, Globe } from "lucide-react";

export const metadata: Metadata = {
  title: "Contact ANV REEALTY",
  description:
    "Contact ANV REEALTY at 315, Bramha Boulevard Towers, Sadhu Vaswani Chowk, Pune, Maharashtra, India or call +91 97661 37115.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Corporate Office"
        title="Connect With ANV REEALTY"
        subtitle="Reach our development, investment, land acquisition, and partnership desks in Pune."
        imageUrl="/images/about-architecture.jpg"
      />

      <section className="py-20 lg:py-28 bg-[#F5F2EA]">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5 space-y-8">
            <div className="border border-[#D8D2C6] bg-white p-8 space-y-6">
              <div className="flex items-start gap-3.5">
                <Building2 className="w-5 h-5 text-[#B9974F] shrink-0 mt-1" />
                <div>
                  <h2 className="font-editorial text-2xl text-[#17211E]">
                    {COMPANY_INFO.name}
                  </h2>
                  <p className="text-sm text-[#77776E] mt-2 leading-relaxed">
                    {COMPANY_INFO.address.line1}
                    <br />
                    {COMPANY_INFO.address.line2}
                    <br />
                    {COMPANY_INFO.address.cityStateCountry}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3.5 text-sm">
                <Phone className="w-5 h-5 text-[#B9974F] shrink-0" />
                <a
                  href={COMPANY_INFO.phoneHref}
                  className="text-[#17211E] font-medium hover:text-[#B9974F] tabular-nums-clean"
                >
                  {COMPANY_INFO.phone}
                </a>
              </div>

              <div className="flex items-center gap-3.5 text-sm">
                <Globe className="w-5 h-5 text-[#B9974F] shrink-0" />
                <a
                  href={COMPANY_INFO.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#17211E] hover:text-[#B9974F]"
                >
                  www.anvreealty.com
                </a>
              </div>

              <div className="pt-2 flex flex-wrap gap-3">
                <a
                  href={COMPANY_INFO.phoneHref}
                  className="px-5 py-3 bg-[#17211E] text-[#F5F2EA] text-xs uppercase tracking-[0.14em]"
                >
                  Call +91 97661 37115
                </a>
                <a
                  href={COMPANY_INFO.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-3 border border-[#17211E] text-[#17211E] text-xs uppercase tracking-[0.14em]"
                >
                  WhatsApp CTA
                </a>
              </div>
            </div>

            <div className="border border-[#D8D2C6] bg-white h-72 overflow-hidden">
              <iframe
                title="ANV REEALTY Office Location — Pune"
                src="https://www.google.com/maps?q=Bramha+Boulevard+Towers+Sadhu+Vaswani+Chowk+Pune&output=embed"
                className="w-full h-full border-0 grayscale"
                loading="lazy"
              />
            </div>
          </div>

          <div className="lg:col-span-7 border border-[#D8D2C6] bg-white p-8 lg:p-12">
            <h2 className="font-editorial text-3xl text-[#17211E] mb-2">
              Submit an Enquiry
            </h2>
            <p className="text-sm text-[#77776E] mb-8">
              Select the relevant enquiry category and our team will respond.
            </p>
            <ContactEnquiryForm />
          </div>
        </div>
      </section>
    </>
  );
}
