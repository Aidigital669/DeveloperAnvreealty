"use client";

import { useState } from "react";
import { CheckCircle2, AlertCircle, Loader2, ShieldCheck } from "lucide-react";

const INVESTOR_CATEGORIES = [
  "Individual Investor",
  "HNI",
  "Business Owner",
  "Strategic Investor",
  "Family Office",
  "Institutional Partner",
];

const INDICATIVE_RANGES = [
  "Indicative Segment: â‚¹25 Lakhs â€“ â‚¹50 Lakhs",
  "Indicative Segment: â‚¹50 Lakhs â€“ â‚¹1 Crore",
  "Indicative Segment: â‚¹1 Crore â€“ â‚¹5 Crore",
  "Indicative Segment: â‚¹5 Crore+",
  "To Be Discussed Upon Mandate",
];

const INVESTMENT_CATEGORIES = [
  "Project Equity",
  "Bulk Inventory",
  "Land Investment",
  "Plotting",
  "Industrial",
  "Healthcare",
  "Redevelopment",
  "Open to Opportunities",
];

const HORIZONS = [
  "12 â€“ 24 Months",
  "24 â€“ 36 Months",
  "3 â€“ 5 Years",
  "5+ Years (Long-Term Asset Holding)",
];

export function InvestorEnquiryForm({ dark = true }: { dark?: boolean }) {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    mobile: "",
    investorCategory: INVESTOR_CATEGORIES[0],
    indicativeRange: INDICATIVE_RANGES[1],
    preferredCategory: INVESTMENT_CATEGORIES[0],
    investmentHorizon: HORIZONS[1],
    message: "",
    acceptedDisclaimer: false,
  });

  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [feedback, setFeedback] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!formData.acceptedDisclaimer) {
      setStatus("error");
      setFeedback(
        "Please acknowledge the regulatory and indicative-planning disclaimer before submitting."
      );
      return;
    }

    setStatus("submitting");
    setFeedback("");

    try {
      const res = await fetch("/api/enquiries/investor", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();
      if (!res.ok) {
        setStatus("error");
        setFeedback(data.error || "Unable to submit enquiry. Please verify your details.");
        return;
      }

      setStatus("success");
      setFeedback(
        data.message ||
          "Your Investor Corridor enquiry has been recorded. Our investment desk will review and connect with you."
      );
      setFormData({
        fullName: "",
        email: "",
        mobile: "",
        investorCategory: INVESTOR_CATEGORIES[0],
        indicativeRange: INDICATIVE_RANGES[1],
        preferredCategory: INVESTMENT_CATEGORIES[0],
        investmentHorizon: HORIZONS[1],
        message: "",
        acceptedDisclaimer: false,
      });
    } catch {
      setStatus("error");
      setFeedback("Network error while submitting enquiry. Please try again.");
    }
  }

  const inputClass = dark
    ? "w-full bg-[#1E4D42] border border-[#D8D2C6]/25 px-4 py-3 text-sm text-[#F8F5EF] placeholder:text-[#D8D2C6]/45 focus:outline-none focus:border-[#B9974F] transition-colors"
    : "w-full bg-white border border-[#D8D2C6] px-4 py-3 text-sm text-[#292D2B] placeholder:text-[#5C6460] focus:outline-none focus:border-[#1E4D42] transition-colors";

  const labelClass = dark
    ? "block text-[11px] uppercase tracking-[0.16em] text-[#D8D2C6]/80 mb-2"
    : "block text-[11px] uppercase tracking-[0.16em] text-[#5C6460] mb-2";

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div>
          <label className={labelClass} htmlFor="inv-name">
            Full Name *
          </label>
          <input
            id="inv-name"
            type="text"
            required
            value={formData.fullName}
            onChange={(e) =>
              setFormData({ ...formData, fullName: e.target.value })
            }
            placeholder="Your full name"
            className={inputClass}
          />
        </div>
        <div>
          <label className={labelClass} htmlFor="inv-email">
            Email Address *
          </label>
          <input
            id="inv-email"
            type="email"
            required
            value={formData.email}
            onChange={(e) =>
              setFormData({ ...formData, email: e.target.value })
            }
            placeholder="name@company.com"
            className={inputClass}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div>
          <label className={labelClass} htmlFor="inv-mobile">
            Mobile Number *
          </label>
          <input
            id="inv-mobile"
            type="tel"
            required
            value={formData.mobile}
            onChange={(e) =>
              setFormData({ ...formData, mobile: e.target.value })
            }
            placeholder="+91 98XXX XXXXX"
            className={inputClass}
          />
        </div>
        <div>
          <label className={labelClass} htmlFor="inv-category">
            Investor Category *
          </label>
          <select
            id="inv-category"
            value={formData.investorCategory}
            onChange={(e) =>
              setFormData({ ...formData, investorCategory: e.target.value })
            }
            className={inputClass}
          >
            {INVESTOR_CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div>
          <label className={labelClass} htmlFor="inv-range">
            Indicative Business-Planning Range *
          </label>
          <select
            id="inv-range"
            value={formData.indicativeRange}
            onChange={(e) =>
              setFormData({ ...formData, indicativeRange: e.target.value })
            }
            className={inputClass}
          >
            {INDICATIVE_RANGES.map((r) => (
              <option key={r} value={r}>
                {r}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className={labelClass} htmlFor="inv-preferred">
            Preferred Investment Category *
          </label>
          <select
            id="inv-preferred"
            value={formData.preferredCategory}
            onChange={(e) =>
              setFormData({ ...formData, preferredCategory: e.target.value })
            }
            className={inputClass}
          >
            {INVESTMENT_CATEGORIES.map((p) => (
              <option key={p} value={p}>
                {p}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label className={labelClass} htmlFor="inv-horizon">
          Investment Horizon *
        </label>
        <select
          id="inv-horizon"
          value={formData.investmentHorizon}
          onChange={(e) =>
            setFormData({ ...formData, investmentHorizon: e.target.value })
          }
          className={inputClass}
        >
          {HORIZONS.map((h) => (
            <option key={h} value={h}>
              {h}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className={labelClass} htmlFor="inv-message">
          Notes / Participation Interests
        </label>
        <textarea
          id="inv-message"
          rows={3}
          value={formData.message}
          onChange={(e) =>
            setFormData({ ...formData, message: e.target.value })
          }
          placeholder="Share any preferred asset classes, Pune micro-markets, or structuring questions..."
          className={inputClass}
        />
      </div>

      <label className="flex items-start gap-3 cursor-pointer">
        <input
          type="checkbox"
          checked={formData.acceptedDisclaimer}
          onChange={(e) =>
            setFormData({ ...formData, acceptedDisclaimer: e.target.checked })
          }
          className="mt-1 accent-[#B9974F]"
        />
        <span
          className={`text-xs leading-relaxed ${
            dark ? "text-[#D8D2C6]/75" : "text-[#5C6460]"
          }`}
        >
          I understand that ANV Investor Corridor is an informational mandate
          desk, indicative ranges are business-planning segments (not public
          investment offers or confirmed minimums), and any participation is
          subject to formal due diligence, documentation, and applicable
          regulatory and legal review.
        </span>
      </label>

      {status === "error" && (
        <div className="flex items-start gap-2.5 p-3.5 border border-red-400/40 bg-red-950/30 text-red-200 text-xs">
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
          <span>{feedback}</span>
        </div>
      )}

      {status === "success" && (
        <div className="flex items-start gap-2.5 p-4 border border-[#B9974F]/50 bg-[#163B32] text-[#F8F5EF] text-xs leading-relaxed">
          <CheckCircle2 className="w-4 h-4 text-[#B9974F] shrink-0 mt-0.5" />
          <span>{feedback}</span>
        </div>
      )}

      <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <button
          type="submit"
          disabled={status === "submitting"}
          className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 bg-[#B9974F] text-[#1E4D42] text-xs font-semibold uppercase tracking-[0.14em] hover:bg-[#A4843F] disabled:opacity-60 transition-colors"
        >
          {status === "submitting" && (
            <Loader2 className="w-4 h-4 animate-spin" />
          )}
          Submit Investor Enquiry
        </button>
        <span
          className={`inline-flex items-center gap-1.5 text-[11px] ${
            dark ? "text-[#D8D2C6]/65" : "text-[#5C6460]"
          }`}
        >
          <ShieldCheck className="w-3.5 h-3.5 text-[#B9974F]" />
          Confidential &amp; encrypted submission
        </span>
      </div>
    </form>
  );
}
