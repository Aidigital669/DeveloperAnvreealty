import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: "Terms and Conditions for ANV REEALTY website usage.",
};

export default function TermsPage() {
  return (
    <section className="pt-36 pb-24 bg-[#F5F2EA]">
      <div className="max-w-3xl mx-auto px-6 space-y-6 text-sm text-[#242824] leading-relaxed">
        <p className="text-xs uppercase tracking-[0.2em] text-[#B9974F]">
          Legal &amp; Compliance
        </p>
        <h1 className="font-editorial text-4xl sm:text-5xl text-[#17211E]">
          Terms &amp; Conditions
        </h1>
        <p>
          By accessing www.anvreealty.com, you agree to these terms of use. All
          information, project descriptions, architectural imagery, and
          corporate overviews are provided for general informational purposes
          only.
        </p>
        <h2 className="font-editorial text-2xl text-[#17211E] pt-4">
          1. Project Information &amp; Verification
        </h2>
        <p>
          Project scales, configurations, and statuses—especially mandates
          marked as &ldquo;To be confirmed&rdquo; or &ldquo;Subject to
          confirmation&rdquo;—are subject to statutory approvals, formal
          documentation, and direct verification with ANV REEALTY.
        </p>
        <h2 className="font-editorial text-2xl text-[#17211E] pt-4">
          2. Third-Party &amp; Association Credentials
        </h2>
        <p>
          References to Viraj Projects represent management-level association
          and Viraj Projects&apos; execution portfolio, and are distinct from
          projects independently completed by ANV REEALTY.
        </p>
      </div>
    </section>
  );
}
