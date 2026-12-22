import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Privacy Policy for ANV REEALTY.",
};

export default function PrivacyPolicyPage() {
  return (
    <section className="pt-36 pb-24 bg-[#F5F2EA]">
      <div className="max-w-3xl mx-auto px-6 space-y-6 text-sm text-[#242824] leading-relaxed">
        <p className="text-xs uppercase tracking-[0.2em] text-[#B9974F]">
          Legal &amp; Compliance
        </p>
        <h1 className="font-editorial text-4xl sm:text-5xl text-[#17211E]">
          Privacy Policy
        </h1>
        <p>
          ANV REEALTY respects your privacy and handles personal and business
          information submitted via our website with strict confidentiality.
        </p>
        <h2 className="font-editorial text-2xl text-[#17211E] pt-4">
          1. Information We Collect
        </h2>
        <p>
          When you submit an enquiry through our Contact, Partnerships, or ANV
          Investor Corridor forms, we collect your name, email address, mobile
          number, category preferences, and message solely to evaluate and
          respond to your request.
        </p>
        <h2 className="font-editorial text-2xl text-[#17211E] pt-4">
          2. Data Protection &amp; Confidentiality
        </h2>
        <p>
          Private investor information and enquiry records are never sold,
          rented, or exposed publicly. Access is restricted to authorised ANV
          REEALTY personnel under role-based access control.
        </p>
        <h2 className="font-editorial text-2xl text-[#17211E] pt-4">
          3. Contact
        </h2>
        <p>
          For privacy-related queries, contact ANV REEALTY at 315, Bramha
          Boulevard Towers, Sadhu Vaswani Chowk, Pune, Maharashtra, India or
          call +91 97661 37115.
        </p>
      </div>
    </section>
  );
}
