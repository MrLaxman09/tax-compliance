import { useState } from "react";
import API from "../../api/api";
import {
  businessTypeOptions,
  pricingComparison,
  pricingPackages,
} from "./homeData";

const createInitialForm = (user) => ({
  name: user?.name || "",
  email: user?.email || "",
  phone: user?.phone || "",
  servicePlan: "GST Filing",
  businessType: "Company",
  businessName: "",
  filingPeriod: "",
  notes: "",
});

export default function PricingSection({ user }) {
  const [pricingForm, setPricingForm] = useState(() => createInitialForm(user));
  const [pricingSubmitting, setPricingSubmitting] = useState(false);
  const [pricingFeedback, setPricingFeedback] = useState({
    type: "",
    text: "",
  });

  const handlePricingFormChange = (event) => {
    const { name, value } = event.target;

    setPricingForm((current) => ({
      ...current,
      [name]: value,
    }));
    setPricingFeedback({ type: "", text: "" });
  };

  const handlePricingSubmit = async (event) => {
    event.preventDefault();
    setPricingSubmitting(true);
    setPricingFeedback({ type: "", text: "" });

    try {
      await API.post("/filing-requests", pricingForm);
      setPricingFeedback({
        type: "success",
        text: "Your filing request has been submitted. Our team will respond shortly.",
      });
      setPricingForm(createInitialForm(user));
    } catch (error) {
      setPricingFeedback({
        type: "error",
        text:
          error.response?.data?.message || "Unable to submit filing request right now.",
      });
    } finally {
      setPricingSubmitting(false);
    }
  };

  return (
    <section
      id="pricing"
      className="scroll-mt-28 border-y border-stone-200 bg-stone-100"
    >
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-orange-600">
              Our Plans & Pricing
            </p>
            <h2 className="mt-3 max-w-3xl text-3xl font-semibold text-slate-900">
              Filing packages with a direct request form for clients ready to
              start.
            </h2>
          </div>
          <a
            href="#filing-request-form"
            className="rounded-full bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
          >
            Request Filing Plan
          </a>
        </div>

        <div className="mt-10">
          <div id="/filing-request-form" className="grid gap-2 md:grid-cols-4">
            {pricingPackages.map((pkg) => (
              <article
                key={pkg.id}
                className={`rounded-[30px] border p-5 shadow-sm border-stone-200 bg-white text-slate-900`}
              >
                <p
                  className={`text-sm font-semibold uppercase tracking-[0.18em] ${pkg.accentClassName}`}
                >
                  {pkg.plan}
                </p>
                <div className="mt-5 flex items-end gap-2">
                  <p className="text-4xl font-semibold">{pkg.price}</p>
                  <p className={`pb-1 text-sm text-slate-700`}>{pkg.cycle}</p>
                </div>
                <p
                  className={`mt-4 text-sm leading-7 text-slate-500
                  }`}
                >
                  {pkg.summary}
                </p>

                <div className="mt-6 space-y-3">
                  {pkg.features.map((feature) => (
                    <div
                      key={feature}
                      className={`py-3 text-smborder-stone-200 bg-stone-50 text-slate-600"
                      `}
                    >
                      <span className="bg-green-500 text-white rounded-full px-1.5 py-1">
                        ✔
                      </span>{" "}
                      {feature}
                    </div>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() =>
                    setPricingForm((current) => ({
                      ...current,
                      servicePlan: pkg.plan,
                    }))
                  }
                  className={`mt-6 rounded-full px-5 py-3 text-sm font-semibold transition ${pkg.buttonClassName}`}
                >
                  Choose {pkg.plan}
                </button>
              </article>
            ))}
          </div>
          <div className="grid md:grid-cols-2 gap-8 mt-10">
            <div className="rounded-[30px]  border border-stone-200 bg-white p-6 overflow-y-auto shadow-sm sm:p-8">
              <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.18em] text-teal-700">
                    Comparison Layout
                  </p>
                  <h3 className="mt-3 text-2xl font-semibold text-slate-900">
                    Compare the filing packages before you submit a request.
                  </h3>
                </div>
              </div>
              <div className="mt-8 overflow-x-auto">
                <table className="min-w-full text-left text-sm lg:text-md">
                  <thead className="border-b border-stone-200 text-slate-500">
                    <tr>
                      <th className="px-3 py-3 font-medium">Feature</th>
                      <th className="px-3 py-3 font-medium">GST Filing</th>
                      <th className="px-3 py-3 font-medium">ITR Filing</th>
                      <th className="px-3 py-3 font-medium">TDS Filing</th>
                      <th className="px-3 py-3 font-medium">
                        Full Compliance Plans
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {pricingComparison.map((row) => (
                      <tr
                        key={row.feature}
                        className="border-b border-stone-100 align-top"
                      >
                        <td className="px-3 py-4 font-semibold text-slate-900">
                          {row.feature}
                        </td>
                        <td className="px-3 py-4 text-slate-600">{row.gst}</td>
                        <td className="px-3 py-4 text-slate-600">{row.itr}</td>
                        <td className="px-3 py-4 text-slate-600">{row.tds}</td>
                        <td className="px-3 py-4 text-slate-600">{row.full}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div
              id="filing-request-form"
              className="rounded-[30px] border border-stone-200 bg-white p-6 shadow-sm scroll-mt-28 sm:p-8"
            >
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-teal-700">
                Filing Request Form
              </p>
              <h3 className="mt-3 text-2xl font-semibold text-slate-900">
                Tell us what you need filed.
              </h3>

              <form className="mt-8 space-y-5" onSubmit={handlePricingSubmit}>
                {pricingFeedback.text ? (
                  <div
                    className={`rounded-2xl px-4 py-3 text-sm ${
                      pricingFeedback.type === "success"
                        ? "border border-emerald-200 bg-emerald-50 text-emerald-700"
                        : "border border-red-200 bg-red-50 text-red-700"
                    }`}
                  >
                    {pricingFeedback.text}
                  </div>
                ) : null}

                <div className="grid gap-5 sm:grid-cols-2">
                  <label className="block">
                    <span className="mb-2 block text-sm font-medium text-slate-700">
                      Full name
                    </span>
                    <input
                      name="name"
                      type="text"
                      value={pricingForm.name}
                      onChange={handlePricingFormChange}
                      className="w-full rounded-2xl border border-stone-200 bg-stone-50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-teal-600 focus:bg-white"
                      placeholder="Enter full name"
                      required
                    />
                  </label>

                  <label className="block">
                    <span className="mb-2 block text-sm font-medium text-slate-700">
                      Email
                    </span>
                    <input
                      name="email"
                      type="email"
                      value={pricingForm.email}
                      onChange={handlePricingFormChange}
                      className="w-full rounded-2xl border border-stone-200 bg-stone-50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-teal-600 focus:bg-white"
                      placeholder="name@company.com"
                      required
                    />
                  </label>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <label className="block">
                    <span className="mb-2 block text-sm font-medium text-slate-700">
                      Phone
                    </span>
                    <input
                      name="phone"
                      type="tel"
                      value={pricingForm.phone}
                      onChange={handlePricingFormChange}
                      className="w-full rounded-2xl border border-stone-200 bg-stone-50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-teal-600 focus:bg-white"
                      placeholder="Enter phone number"
                      required
                    />
                  </label>

                  <label className="block">
                    <span className="mb-2 block text-sm font-medium text-slate-700">
                      Package
                    </span>
                    <select
                      name="servicePlan"
                      value={pricingForm.servicePlan}
                      onChange={handlePricingFormChange}
                      className="w-full rounded-2xl border border-stone-200 bg-stone-50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-teal-600 focus:bg-white"
                    >
                      {pricingPackages.map((pkg) => (
                        <option key={pkg.id} value={pkg.plan}>
                          {pkg.plan}
                        </option>
                      ))}
                    </select>
                  </label>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <label className="block">
                    <span className="mb-2 block text-sm font-medium text-slate-700">
                      Business type
                    </span>
                    <select
                      name="businessType"
                      value={pricingForm.businessType}
                      onChange={handlePricingFormChange}
                      className="w-full rounded-2xl border border-stone-200 bg-stone-50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-teal-600 focus:bg-white"
                    >
                      {businessTypeOptions.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </label>

                  <label className="block">
                    <span className="mb-2 block text-sm font-medium text-slate-700">
                      Filing period
                    </span>
                    <input
                      name="filingPeriod"
                      type="text"
                      value={pricingForm.filingPeriod}
                      onChange={handlePricingFormChange}
                      className="w-full rounded-2xl border border-stone-200 bg-stone-50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-teal-600 focus:bg-white"
                      placeholder="Apr 2026 / FY 2025-26"
                    />
                  </label>
                </div>

                <label className="block">
                  <span className="mb-2 block text-sm font-medium text-slate-700">
                    Business name
                  </span>
                  <input
                    name="businessName"
                    type="text"
                    value={pricingForm.businessName}
                    onChange={handlePricingFormChange}
                    className="w-full rounded-2xl border border-stone-200 bg-stone-50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-teal-600 focus:bg-white"
                    placeholder="Optional business or entity name"
                  />
                </label>

                <label className="block">
                  <span className="mb-2 block text-sm font-medium text-slate-700">
                    Notes
                  </span>
                  <textarea
                    name="notes"
                    value={pricingForm.notes}
                    onChange={handlePricingFormChange}
                    rows="5"
                    className="w-full resize-none rounded-2xl border border-stone-200 bg-stone-50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-teal-600 focus:bg-white"
                    placeholder="Tell us about the filing requirement, urgency, or missing documents"
                  />
                </label>

                <button
                  type="submit"
                  disabled={pricingSubmitting}
                  className="w-full rounded-full bg-orange-500 px-5 py-3 text-sm font-semibold text-white transition hover:bg-orange-600 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {pricingSubmitting
                    ? "Submitting..."
                    : "Submit Filing Request"}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
