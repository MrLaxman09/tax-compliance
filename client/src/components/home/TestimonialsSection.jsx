import { useEffect, useState } from "react";
import { testimonials } from "./homeData";

export default function TestimonialsSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % testimonials.length);
    }, 5000);

    return () => {
      window.clearInterval(intervalId);
    };
  }, []);

  const activeTestimonial = testimonials[activeIndex];

  return (
    <section id="testimonials" className="scroll-mt-28 border-y border-stone-200 bg-white">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-orange-600">
              Testimonials
            </p>
            <h2 className="mt-3 max-w-3xl text-3xl font-semibold text-slate-900">
              What clients say after moving compliance tracking into one system.
            </h2>
          </div>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-[1.1fr,0.9fr]">
          <div className="rounded-[32px] bg-slate-900 p-8 text-white shadow-xl">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-teal-300">
              Client Review
            </p>
            <p className="mt-6 text-2xl leading-10">
              &quot;{activeTestimonial.review}&quot;
            </p>
            <div className="mt-8 border-t border-white/10 pt-6">
              <p className="text-lg font-semibold">{activeTestimonial.name}</p>
              <p className="mt-2 text-sm text-slate-300">{activeTestimonial.company}</p>
              <p className="mt-3 text-sm font-semibold uppercase tracking-[0.18em] text-orange-200">
                5/5 client feedback
              </p>
            </div>
          </div>

          <div className="grid gap-5">
            <div className="rounded-[32px] border border-stone-200 bg-stone-50 p-6 shadow-sm">
              <div className="flex items-center justify-between gap-4">
                <p className="text-sm font-semibold uppercase tracking-[0.18em] text-teal-700">
                  Review Carousel
                </p>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      setActiveIndex((current) =>
                        current === 0 ? testimonials.length - 1 : current - 1,
                      )
                    }
                    className="rounded-full border border-stone-300 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-white"
                  >
                    Prev
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setActiveIndex((current) => (current + 1) % testimonials.length)
                    }
                    className="rounded-full bg-slate-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-800"
                  >
                    Next
                  </button>
                </div>
              </div>

              <div className="mt-6 space-y-4">
                {testimonials.map((item, index) => (
                  <button
                    key={item.name}
                    type="button"
                    onClick={() => setActiveIndex(index)}
                    className={`w-full rounded-3xl border px-5 py-4 text-left transition ${
                      index === activeIndex
                        ? "border-slate-900 bg-white shadow-sm"
                        : "border-stone-200 bg-stone-100 hover:bg-white"
                    }`}
                  >
                    <p className="text-sm font-semibold text-slate-900">{item.name}</p>
                    <p className="mt-1 text-xs text-slate-500">{item.company}</p>
                    <p className="mt-3 text-sm leading-7 text-slate-600">
                      {item.review}
                    </p>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
