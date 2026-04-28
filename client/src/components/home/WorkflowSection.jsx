import { workflow } from "./homeData";

export default function WorkflowSection() {
  return (
    <section className="border-y border-stone-200 bg-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[1.2fr,0.8fr] lg:px-8">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-orange-600">
            Operating flow
          </p>
          <h2 className="mt-4 text-3xl font-semibold text-slate-900">
            Built for practical filing work, not a marketing demo.
          </h2>
          <div className="mt-8 space-y-4">
            {workflow.map((step, index) => (
              <div
                key={step}
                className="flex items-start gap-4 rounded-2xl border border-stone-200 bg-stone-50 p-5"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-900 text-sm font-semibold text-white">
                  {index + 1}
                </div>
                <p className="pt-1 text-base leading-7 text-slate-600">{step}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-col justify-between rounded-3xl bg-slate-900 p-8 text-white shadow-lg">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-teal-300">
              Supported documents
            </p>
            <div className="mt-8 grid gap-4">
              {["GST returns", "ITR working papers", "TDS certificates"].map(
                (item) => (
                  <div
                    key={item}
                    className="rounded-2xl border border-white/10 bg-white/5 p-4"
                  >
                    <p className="text-lg font-semibold">{item}</p>
                  </div>
                ),
              )}
            </div>
          </div>

          <div className="mt-10 rounded-2xl border border-orange-300/30 bg-orange-500/10 p-5">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-orange-200">
              Access model
            </p>
            <p className="mt-3 text-sm leading-7 text-slate-100">
              Clients self-register as client users. Admin users are managed
              separately and get full visibility into users, uploads, and filing
              status updates.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
