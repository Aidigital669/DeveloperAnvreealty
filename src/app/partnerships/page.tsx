import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { ContactEnquiryForm } from "@/components/forms/ContactEnquiryForm";
import { PARTNER_TYPES } from "@/lib/data";

export const metadata: Metadata = {
  title: "Strategic Partnerships",
  description:
    "Partner with ANV REEALTY as a developer, landowner, bulk inventory seller, contractor, material supplier, housing society, or operator.",
};

export default async function PartnershipsPage({
  searchParams,
}: {
  searchParams: Promise<{ type?: string }>;
}) {
  const params = await searchParams;
  const defaultType = params?.type || "Development Partnership";

  return (
    <>
      <PageHero
        eyebrow="Strategic Partnerships"
        title="Building Strategic Relationships Across Real Estate"
        subtitle="We collaborate with developers, landowners, contractors, material suppliers, housing societies, and institutional operators."
        imageUrl="/images/about-architecture.jpg"
      />

      <section className="py-20 lg:py-28 bg-[#F5F2EA]">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {PARTNER_TYPES.map((p) => (
              <div
                key={p.title}
                className="border border-[#D8D2C6] bg-white p-6"
              >
                <h2 className="font-editorial text-xl text-[#17211E] mb-2">
                  {p.title}
                </h2>
                <p className="text-xs text-[#77776E] leading-relaxed">
                  {p.description}
                </p>
              </div>
            ))}
          </div>

          <div className="lg:col-span-6 border border-[#D8D2C6] bg-white p-8 lg:p-10">
            <h2 className="font-editorial text-3xl text-[#17211E] mb-2">
              Partnership Proposal Desk
            </h2>
            <p className="text-sm text-[#77776E] mb-6">
              Submit your land parcel, development mandate, society proposal, or
              supply capability.
            </p>
            <ContactEnquiryForm
              mode="partnership"
              defaultType={defaultType}
            />
          </div>
        </div>
      </section>
    </>
  );
}
