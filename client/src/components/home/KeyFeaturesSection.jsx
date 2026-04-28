import { keyFeatures } from "./homeData";

export default function KeyFeaturesSection() {
  return (
    <section className="border-y border-stone-200 bg-white">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-orange-600">
              Key Features
            </p>
            <h2 className="mt-3 max-w-3xl text-3xl font-semibold text-slate-900">
              Operational features that make the platform feel dependable from
              the first upload onward.
            </h2>
          </div>
          
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {keyFeatures.map((feature) => (
            <article
              key={feature.title}
              className="rounded-3xl border border-stone-200 bg-stone-50 p-5 shadow-sm"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-slate-900 text-xs font-semibold uppercase tracking-[0.12em] text-white">
                  {feature.icon}
                </div>
                <div className="inline-flex items-center rounded border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-emerald-700">
                  ✔
                </div>
              </div>
              <h3 className="mt-5 text-lg font-semibold text-slate-900">
                {feature.title}
              </h3>
              <p className="mt-3 text-sm leading-7 text-slate-500">
                {feature.detail}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
