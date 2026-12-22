"use client";

import { useState } from "react";
import { CheckCircle2, AlertCircle, Loader2 } from "lucide-react";

const ENQUIRY_TYPES = [
  "Development Partnership",
  "Investment Opportunity",
  "Land Acquisition",
  "Bulk Inventory",
  "Redevelopment",
  "Industrial Development",
  "Healthcare Project",
  "General Enquiry",
];

export function ContactEnquiryForm({
  defaultType = "Development Partnership",
  mode = "general",
}: {
  defaultType?: string;
  mode?: "general" | "partnership";
}) {
  const [formData, setFormData] = useState({
    name: "",
    mobile: "",
    email: "",
    enquiryType: defaultType,
    organization: "",
    location: "",
    message: "",
  });

  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [feedback, setFeedback] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("submitting");
    setFeedback("");

    const endpoint =
      mode === "partnership"
        ? "/api/enquiries/partnership"
        : "/api/enquiries/general";

    const payload =
      mode === "partnership"
        ? {
            name: formData.name,
            organization: formData.organization,
            email: formData.email,
            mobile: formData.mobile,
            partnerType: formData.enquiryType,
            location: formData.location,
            message: formData.message,
          }
        : {
            name: formData.name,
            mobile: formData.mobile,
            email: formData.email,
            enquiryType: formData.enquiryType,
            message: formData.message,
          };

    try {
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      if (!res.ok) {
        setStatus("error");
        setFeedback(
          data.error || "Unable to submit enquiry. Please check all fields."
        );
        return;
      }

      setStatus("success");
      setFeedback(
        data.message ||
          "Thank you. Your enquiry has been received by ANV REEALTY."
      );
      setFormData({
        name: "",
        mobile: "",
        email: "",
        enquiryType: defaultType,
        organization: "",
        location: "",
        message: "",
      });
    } catch {
      setStatus("error");
      setFeedback("Network error while submitting enquiry. Please try again.");
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label
            htmlFor={`contact-name-${mode}`}
            className="block text-[11px] uppercase tracking-[0.16em] text-[#77776E] mb-2"
          >
            Name *
          </label>
          <input
            id={`contact-name-${mode}`}
            type="text"
            required
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            placeholder="Full Name"
            className="w-full bg-white border border-[#D8D2C6] px-4 py-3 text-sm text-[#242824] placeholder:text-[#77776E]/70 focus:outline-none focus:border-[#17211E]"
          />
        </div>
        <div>
          <label
            htmlFor={`contact-mobile-${mode}`}
            className="block text-[11px] uppercase tracking-[0.16em] text-[#77776E] mb-2"
          >
            Mobile *
          </label>
          <input
            id={`contact-mobile-${mode}`}
            type="tel"
            required
            value={formData.mobile}
            onChange={(e) =>
              setFormData({ ...formData, mobile: e.target.value })
            }
            placeholder="+91 98XXX XXXXX"
            className="w-full bg-white border border-[#D8D2C6] px-4 py-3 text-sm text-[#242824] placeholder:text-[#77776E]/70 focus:outline-none focus:border-[#17211E]"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label
            htmlFor={`contact-email-${mode}`}
            className="block text-[11px] uppercase tracking-[0.16em] text-[#77776E] mb-2"
          >
            Email *
          </label>
          <input
            id={`contact-email-${mode}`}
            type="email"
            required
            value={formData.email}
            onChange={(e) =>
              setFormData({ ...formData, email: e.target.value })
            }
            placeholder="email@domain.com"
            className="w-full bg-white border border-[#D8D2C6] px-4 py-3 text-sm text-[#242824] placeholder:text-[#77776E]/70 focus:outline-none focus:border-[#17211E]"
          />
        </div>
        <div>
          <label
            htmlFor={`contact-type-${mode}`}
            className="block text-[11px] uppercase tracking-[0.16em] text-[#77776E] mb-2"
          >
            {mode === "partnership" ? "Partner Category *" : "Enquiry Type *"}
          </label>
          <select
            id={`contact-type-${mode}`}
            value={formData.enquiryType}
            onChange={(e) =>
              setFormData({ ...formData, enquiryType: e.target.value })
            }
            className="w-full bg-white border border-[#D8D2C6] px-4 py-3 text-sm text-[#242824] focus:outline-none focus:border-[#17211E]"
          >
            {ENQUIRY_TYPES.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </div>
      </div>

      {mode === "partnership" && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <label
              htmlFor="partner-org"
              className="block text-[11px] uppercase tracking-[0.16em] text-[#77776E] mb-2"
            >
              Organization / Society Name
            </label>
            <input
              id="partner-org"
              type="text"
              value={formData.organization}
              onChange={(e) =>
                setFormData({ ...formData, organization: e.target.value })
              }
              placeholder="Company or Housing Society"
              className="w-full bg-white border border-[#D8D2C6] px-4 py-3 text-sm text-[#242824] focus:outline-none focus:border-[#17211E]"
            />
          </div>
          <div>
            <label
              htmlFor="partner-loc"
              className="block text-[11px] uppercase tracking-[0.16em] text-[#77776E] mb-2"
            >
              Asset / Site Location
            </label>
            <input
              id="partner-loc"
              type="text"
              value={formData.location}
              onChange={(e) =>
                setFormData({ ...formData, location: e.target.value })
              }
              placeholder="Pune / Micro-market"
              className="w-full bg-white border border-[#D8D2C6] px-4 py-3 text-sm text-[#242824] focus:outline-none focus:border-[#17211E]"
            />
          </div>
        </div>
      )}

      <div>
        <label
          htmlFor={`contact-msg-${mode}`}
          className="block text-[11px] uppercase tracking-[0.16em] text-[#77776E] mb-2"
        >
          Message *
        </label>
        <textarea
          id={`contact-msg-${mode}`}
          rows={4}
          required
          value={formData.message}
          onChange={(e) =>
            setFormData({ ...formData, message: e.target.value })
          }
          placeholder="Tell us about your requirement, land parcel, project, or partnership interest..."
          className="w-full bg-white border border-[#D8D2C6] px-4 py-3 text-sm text-[#242824] placeholder:text-[#77776E]/70 focus:outline-none focus:border-[#17211E]"
        />
      </div>

      {status === "error" && (
        <div className="flex items-start gap-2.5 p-3.5 border border-red-300 bg-red-50 text-red-800 text-xs">
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
          <span>{feedback}</span>
        </div>
      )}

      {status === "success" && (
        <div className="flex items-start gap-2.5 p-4 border border-[#B9974F] bg-[#F5F2EA] text-[#17211E] text-xs">
          <CheckCircle2 className="w-4 h-4 text-[#B9974F] shrink-0 mt-0.5" />
          <span>{feedback}</span>
        </div>
      )}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 bg-[#17211E] text-[#F5F2EA] text-xs font-semibold uppercase tracking-[0.14em] hover:bg-[#26332E] disabled:opacity-60 transition-colors"
      >
        {status === "submitting" && (
          <Loader2 className="w-4 h-4 animate-spin" />
        )}
        Submit Enquiry
      </button>
    </form>
  );
}
