import { Link } from "react-router-dom";

const termsItems = [
  {
    title: "Platform Use",
    body: "Clients may use the platform to register, submit filing requests, upload documents, track status, and review records connected to their compliance workflow.",
  },
  {
    title: "Client Responsibility",
    body: "Clients are responsible for sharing accurate information, complete documents, and timely responses where additional clarification is required for filings.",
  },
  {
    title: "Service Scope",
    body: "Packages such as GST Filing, ITR Filing, TDS Filing, and Full Compliance Plans are delivered according to the operational scope communicated during engagement.",
  },
  {
    title: "Turnaround and Communication",
    body: "Response windows and handling priority depend on the selected package, document completeness, and the complexity of the compliance matter.",
  },
];

export default function TermsOfUse() {
  return (
    <main className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="rounded-[32px] bg-white p-8 shadow-sm sm:p-10">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-orange-600">
          Terms of Use
        </p>
        <h1 className="mt-4 text-4xl font-semibold text-slate-900">
          Terms governing use of the GST Tax & Compliance Platform
        </h1>
        <p className="mt-4 text-sm leading-7 text-slate-500">
          Last updated: April 27, 2026
        </p>

        <div className="mt-10 space-y-6">
          {termsItems.map((item) => (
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
            Request Clarification
          </a>
        </div>
      </div>
    </main>
  );
}
