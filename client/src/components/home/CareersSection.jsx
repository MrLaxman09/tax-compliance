import { careerHighlights, openRoles } from "./homeData";

export default function CareersSection() {
  return (
    <section id="careers" className="scroll-mt-28 border-t border-stone-200 bg-white">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-[0.95fr,1.05fr]">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-orange-600">
              Career Section
            </p>
            <h2 className="mt-4 text-3xl font-semibold text-slate-900">
              Build tax operations that are structured, fast, and client-facing.
            </h2>
            <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-500">
              We need people who are comfortable with detail, deadlines,
              documentation, and modern workflow systems. The platform is part
              product, part operations engine.
            </p>

            <div className="mt-8 space-y-4">
              {careerHighlights.map((item) => (
                <div
                  key={item}
                  className="rounded-2xl border border-stone-200 bg-stone-50 px-5 py-4 text-sm leading-7 text-slate-600"
                >
                  {item}
                </div>
              ))}
            </div>
          </div>

          <div className="grid gap-6">
            <div className="rounded-3xl border border-stone-200 bg-stone-50 p-6">
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-teal-700">
                Current Focus Roles
              </p>
              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                {openRoles.map((role) => (
                  <div
                    key={role}
                    className="rounded-2xl border border-white bg-white px-4 py-4 text-sm font-semibold text-slate-900 shadow-sm"
                  >
                    {role}
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-3xl bg-slate-900 p-6 text-white">
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-teal-300">
                Work style
              </p>
              <div className="mt-5 grid gap-4 sm:grid-cols-3">
                <div>
                  <p className="text-2xl font-semibold">01</p>
                  <p className="mt-2 text-sm leading-7 text-slate-200">
                    Process-driven delivery across monthly and quarterly cycles.
                  </p>
                </div>
                <div>
                  <p className="text-2xl font-semibold">02</p>
                  <p className="mt-2 text-sm leading-7 text-slate-200">
                    Strong client communication tied to actual filing progress.
                  </p>
                </div>
                <div>
                  <p className="text-2xl font-semibold">03</p>
                  <p className="mt-2 text-sm leading-7 text-slate-200">
                    Systems thinking for compliance automation and review quality.
                  </p>
                </div>
              </div>
              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href="mailto:careers@gstplatform.in"
                  className="rounded-full bg-orange-500 px-5 py-3 text-sm font-semibold text-white transition hover:bg-orange-600"
                >
                  careers@gstplatform.in
                </a>
                <a
                  href="#consultation"
                  className="rounded-full border border-white/20 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
                >
                  Learn More
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
