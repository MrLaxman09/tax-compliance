import { Link } from "react-router-dom";

const policyItems = [
  {
    title: "Information We Collect",
    body: "We collect account details, filing request information, uploaded tax documents, and operational communication needed to deliver GST, ITR, TDS, and compliance services.",
  },
  {
    title: "How We Use Information",
    body: "We use client information to manage document intake, filing workflows, reminders, acknowledgements, billing records, and support communication inside the platform.",
  },
  {
    title: "Storage and Protection",
    body: "Uploaded records are stored in the platform workflow and access is limited to the relevant client and authorized admin or accountant users handling the request.",
  },
  {
    title: "Sharing",
    body: "We do not share client records beyond what is operationally required to process filings, provide advisory support, or comply with legal obligations.",
  },
];

export default function PrivacyPolicy() {
  return (
    <main className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="rounded-[32px] bg-white p-8 shadow-sm sm:p-10">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-teal-700">
          Privacy Policy
        </p>
        <h1 className="mt-4 text-4xl font-semibold text-slate-900">
          Privacy and data handling for the GST Tax & Compliance Platform
        </h1>
        <p className="mt-4 text-sm leading-7 text-slate-500">
          Last updated: April 27, 2026
        </p>

        <div className="mt-10 space-y-6">
          {policyItems.map((item) => (
            <section
              key={item.title}
              className="rounded-3xl border border-stone-200 bg-stone-50 p-6"
            >
              <h2 className="text-xl font-semibold text-slate-900">{item.title}</h2>
              <p className="mt-3 text-sm leading-7 text-slate-600">{item.body}</p>
            </section>
          ))}
        </div>

        <div className="mt-10 flex flex-wrap gap-3">
          <Link
            to="/"
            className="rounded-full bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
          >
            Back to Home
          </Link>
          <a
            href="mailto:support@gstplatform.in"
            className="rounded-full border border-stone-300 px-5 py-3 text-sm font-semibold text-slate-700 transition hover:bg-stone-50"
          >
            Contact Support
          </a>
        </div>
      </div>
    </main>
  );
}
