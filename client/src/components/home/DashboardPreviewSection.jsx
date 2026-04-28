import { Link } from "react-router-dom";
import {
  acknowledgementHistory,
  dashboardPreviewCards,
  dueDateReminders,
  paymentHistory,
} from "./homeData";

export default function DashboardPreviewSection({ workspacePath }) {
  return (
    <section className="bg-stone-100">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 className="mt-3 max-w-3xl text-3xl font-semibold text-slate-900">
              A clearer operating view for clients who want status, reminders,
              records, and direct accountant access.
            </h2>
          </div>
          <Link
            to={workspacePath}
            className="rounded-full bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
          >
            Open Dashboard
          </Link>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-[1.2fr,0.8fr]">
          <div className="rounded-[32px] border border-stone-200 bg-white p-6 shadow-sm sm:p-8">
            <div className="grid gap-4 md:grid-cols-3">
              {dashboardPreviewCards.map((card) => (
                <article
                  key={card.label}
                  className={`rounded-2xl border p-4 ${card.tone}`}
                >
                  <p className="text-xs font-semibold uppercase tracking-[0.18em]">
                    {card.label}
                  </p>
                  <p className="mt-4 text-3xl font-semibold">{card.value}</p>
                  <p className="mt-2 text-sm opacity-80">{card.detail}</p>
                </article>
              ))}
            </div>

            <div className="mt-4 space-y-3">
              <div className="grid md:grid-cols-2 gap-3">
                <div className="rounded-3xl bg-slate-900 p-6 text-white">
                  <p className="text-sm font-semibold uppercase tracking-[0.18em] text-teal-300">
                    Monthly Upload
                  </p>
                  <h3 className="mt-4 text-2xl font-semibold">
                    Submit this month&apos;s compliance pack
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-slate-200">
                    Drag in returns, challans, working papers, or supporting
                    documents and route them directly into the filing queue.
                  </p>
                  <button
                    type="button"
                    className="mt-6 rounded-full bg-orange-500 px-5 py-3 text-sm font-semibold text-white transition hover:bg-orange-600"
                  >
                    Upload for April
                  </button>
                </div>
                <div className="rounded-3xl border border-stone-200 bg-stone-50 p-5">
                  <p className="text-sm font-semibold uppercase tracking-[0.18em] text-orange-600">
                    Due Date Reminders
                  </p>
                  <p className="mt-2 text-sm text-slate-500">
                    Upcoming deadlines surfaced before they become follow-up
                    issues.
                  </p>
                  <div className="mt-5 space-y-3">
                    {dueDateReminders.map((item) => (
                      <div
                        key={item.title}
                        className="flex items-center justify-between gap-4 rounded-2xl border border-stone-200 bg-white px-4 py-3"
                      >
                        <div>
                          <p className="text-sm font-semibold text-slate-900">
                            {item.title}
                          </p>
                          <p className="mt-1 text-xs text-slate-500">
                            {item.date}
                          </p>
                        </div>
                        <span className="rounded-full bg-slate-900 px-3 py-1 text-xs font-semibold text-white">
                          {item.priority}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              
                <div className="grid gap-6 md:grid-cols-2">
                  <div className="rounded-3xl border border-stone-200 bg-white p-5">
                    <p className="text-sm font-semibold uppercase tracking-[0.18em] text-teal-700">
                      Acknowledgement History
                    </p>
                    <div className="mt-5 space-y-4">
                      {acknowledgementHistory.map((item) => (
                        <div
                          key={item.ref}
                          className="border-t border-stone-200 pt-4"
                        >
                          <p className="text-sm font-semibold text-slate-900">
                            {item.title}
                          </p>
                          <p className="mt-1 text-xs text-slate-500">
                            {item.ref} | {item.date}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="rounded-3xl border border-stone-200 bg-white p-5">
                    <p className="text-sm font-semibold uppercase tracking-[0.18em] text-teal-700">
                      Payment History
                    </p>
                    <div className="mt-5 space-y-4">
                      {paymentHistory.map((item) => (
                        <div
                          key={item.label}
                          className="flex items-start justify-between gap-4 border-t border-stone-200 pt-4"
                        >
                          <div>
                            <p className="text-sm font-semibold text-slate-900">
                              {item.label}
                            </p>
                            <p className="mt-1 text-xs text-slate-500">
                              {item.amount}
                            </p>
                          </div>
                          <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
                            {item.status}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              
            </div>
          </div>

          <div className="rounded-[32px] bg-slate-700 p-6 text-white shadow-xl sm:p-8">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-orange-200">
              Chat with Accountant
            </p>
            <h3 className="mt-4 text-2xl font-semibold">
              Keep document questions inside the workflow.
            </h3>
            <div className="mt-6 space-y-4">
              <div className="max-w-[88%] rounded-3xl rounded-bl-md bg-white/10 px-4 py-3 text-sm leading-7 text-slate-100">
                We received your GSTR-3B working file. Please attach the challan
                copy before 6 PM.
              </div>
              <div className="ml-auto max-w-[88%] rounded-3xl rounded-br-md bg-orange-500 px-4 py-3 text-sm leading-7 text-white">
                Uploading it now. Also sharing the purchase register in the same
                monthly pack.
              </div>
              <div className="max-w-[88%] rounded-3xl rounded-bl-md bg-white/10 px-4 py-3 text-sm leading-7 text-slate-100">
                Perfect. Once reviewed, the acknowledgement will be reflected in
                your filing history automatically.
              </div>
            </div>

            <div className="mt-8 rounded-3xl border border-white/10 bg-white/5 p-5">
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-teal-300">
                Why it matters
              </p>
              <div className="mt-4 space-y-3 text-sm leading-7 text-slate-200">
                <p>
                  One thread for upload clarifications, missing files, and
                  filing updates.
                </p>
                <p>
                  Fewer external calls and less context loss between client and
                  accountant.
                </p>
                <p>
                  Operational trail that sits next to acknowledgements and
                  payment records.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
