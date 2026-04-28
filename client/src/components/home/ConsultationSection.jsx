import { Link } from "react-router-dom";

export default function ConsultationSection({ workspacePath }) {
  return (
    <section id="consultation" className="scroll-mt-28 bg-stone-100">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="rounded-[32px] bg-slate-900 p-8 text-white shadow-xl sm:p-10">
          <div className="grid gap-8 lg:grid-cols-[1fr,0.9fr] lg:items-end">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-teal-300">
                Consultation
              </p>
              <h2 className="mt-4 text-3xl font-semibold">
                Need a tax expert before you start the filing workflow?
              </h2>
              <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-200">
                Use the platform to begin document collection or move straight
                into a consultation-led intake for GST, ITR, TDS, or business
                registration work.
              </p>
            </div>

            <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
              <div className="space-y-3 text-sm text-slate-100">
                <p>Priority review for compliance-heavy cases</p>
                <p>Structured intake before document upload begins</p>
                <p>Admin-managed follow-through after the first consultation</p>
              </div>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  to={workspacePath}
                  className="rounded-full bg-orange-500 px-5 py-3 text-sm font-semibold text-white transition hover:bg-orange-600"
                >
                  Get Started
                </Link>
                <Link
                  to="/login"
                  className="rounded-full border border-white/20 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
                >
                  Login
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
