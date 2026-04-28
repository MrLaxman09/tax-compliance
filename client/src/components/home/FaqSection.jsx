import { useState } from "react";
import { faqs } from "./homeData";

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section id="faq" className="scroll-mt-28 bg-stone-100">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-teal-700">
              FAQ Section
            </p>
            <h2 className="mt-3 max-w-3xl text-3xl font-semibold text-slate-900">
              Common questions around GST, ITR, TDS, and how the platform works.
            </h2>
          </div>
          <div className="rounded-full border border-stone-200 bg-white px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
            Practical answers
          </div>
        </div>

        <div className="mt-10 grid gap-4">
          {faqs.map((item, index) => {
            const isOpen = index === openIndex;

            return (
              <article
                key={item.question}
                className="rounded-3xl border border-stone-200 bg-white p-6 shadow-sm"
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? -1 : index)}
                  className="flex w-full items-start justify-between gap-4 text-left"
                >
                  <div>
                    <p className="text-lg font-semibold text-slate-900">
                      {item.question}
                    </p>
                  </div>
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-stone-100 text-sm font-semibold text-slate-700">
                    {isOpen ? "-" : "+"}
                  </div>
                </button>
                {isOpen ? (
                  <p className="mt-5 max-w-4xl text-sm leading-7 text-slate-500">
                    {item.answer}
                  </p>
                ) : null}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
