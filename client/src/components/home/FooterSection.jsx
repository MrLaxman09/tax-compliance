import { Link } from "react-router-dom";
import { serviceLinks } from "./homeData";

const quickLinks = [
  { label: "Home", href: "/" },
  { label: "Pricing", href: "#pricing" },
  { label: "Why Choose Us", href: "#why-choose-us" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "FAQ", href: "#faq" },
  { label: "Careers", href: "#careers" },
];

const contactItems = [
  { label: "Email", value: "support@gstplatform.in", href: "mailto:support@gstplatform.in" },
  { label: "Phone", value: "+91 98765 43210", href: "tel:+919876543210" },
  { label: "Office", value: "Ahmedabad, Gujarat" },
];

export default function FooterSection() {
  return (
    <footer className="border-t border-slate-800 bg-slate-950 text-white">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[1.1fr,0.9fr,0.9fr,0.9fr]">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-teal-300">
              GST Tax & Compliance Platform
            </p>
            <h2 className="mt-4 max-w-sm text-2xl font-semibold">
              Compliance workflows with clearer tracking, faster follow-up, and
              cleaner client communication.
            </h2>
            <p className="mt-4 max-w-md text-sm leading-7 text-slate-300">
              Built for GST, ITR, TDS, registration work, and recurring
              compliance operations that need one dependable operating surface.
            </p>
          </div>

          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-orange-200">
              Quick Links
            </p>
            <div className="mt-5 grid gap-3 text-sm text-slate-300">
              {quickLinks.map((item) =>
                item.href === "/" ? (
                  <Link
                    key={item.label}
                    to="/"
                    className="transition hover:text-white"
                  >
                    {item.label}
                  </Link>
                ) : (
                  <a
                    key={item.label}
                    href={item.href}
                    className="transition hover:text-white"
                  >
                    {item.label}
                  </a>
                ),
              )}
            </div>
          </div>

          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-orange-200">
              Services
            </p>
            <div className="mt-5 grid gap-3 text-sm text-slate-300">
              {serviceLinks.map((service) => (
                <a
                  key={service.id}
                  href="#filing-request-form"
                  className="transition hover:text-white"
                >
                  {service.label}
                </a>
              ))}
              <a href="#pricing" className="transition hover:text-white">
                Full Compliance Plans
              </a>
            </div>
          </div>

          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-orange-200">
              Contact
            </p>
            <div className="mt-5 grid gap-4 text-sm text-slate-300">
              {contactItems.map((item) => (
                <div key={item.label}>
                  <p className="font-semibold text-white">{item.label}</p>
                  {item.href ? (
                    <a
                      href={item.href}
                      className="mt-1 inline-block transition hover:text-white"
                    >
                      {item.value}
                    </a>
                  ) : (
                    <p className="mt-1">{item.value}</p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-white/10 pt-6 text-sm text-slate-400 md:flex-row md:items-center md:justify-between">
          <p>© 2026 GST Tax & Compliance Platform. All rights reserved.</p>
          <div className="flex flex-wrap gap-5">
            <Link to="/privacy-policy" className="transition hover:text-white">
              Privacy Policy
            </Link>
            <Link to="/terms-of-use" className="transition hover:text-white">
              Terms of Use
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
