import { whyChooseUs } from "./homeData";

export default function WhyChooseUsSection() {
  return (
    <section id="why-choose-us" className="scroll-mt-28 border-y border-stone-200 bg-white">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-teal-700">
              Why Choose Us?
            </p>
            <h2 className="mt-3 max-w-3xl text-3xl font-semibold text-slate-900">
              Process discipline, security, and response quality built into the
              compliance workflow.
            </h2>
          </div>
         
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {whyChooseUs.map((item) => (
            <article
              key={item.title}
              className="rounded-3xl border border-stone-200 bg-stone-50 p-6 shadow-sm"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-900 text-xs font-semibold uppercase tracking-[0.12em] text-white">
                {item.icon}
              </div>
              <h3 className="mt-5 text-xl font-semibold text-slate-900">
                {item.title}
              </h3>
              <p className="mt-3 text-sm leading-7 text-slate-500">
                {item.detail}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
