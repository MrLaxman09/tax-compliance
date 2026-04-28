import { Link } from "react-router-dom";
import heroImage from "../../assets/hero.png";
import { serviceLinks } from "./homeData";


export default function HeroSection({ workspacePath }) {
  return (
    <section
      className="relative min-h-[82vh] overflow-hidden"
      style={{
        backgroundImage: `linear-gradient(120deg, rgba(15, 23, 42, 0.86), rgba(13, 148, 136, 0.72)), url(${heroImage})`,
        backgroundPosition: "center",
        backgroundSize: "cover",
      }}
    >
      <div className="grid items-center max-w-[90%] mx-auto md:grid-cols-2 gap-5">
        <div className="mx-auto flex min-h-[82vh] max-w-7xl items-end px-4 pb-20 pt-24 sm:px-6 lg:px-8">
          <div className="max-w-3xl text-white">
            <p className="text-sm font-semibold uppercase tracking-[0.28em] text-orange-200">
              GST Tax & Compliance Platform
            </p>
            <h1 className="mt-6 max-w-2xl text-5xl font-semibold leading-tight sm:text-6xl">
              India&apos;s Most Trusted Tax & Compliance Platform
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-100">
              Built for firms and clients who need dependable compliance
              workflows, better filing visibility, and less manual follow-up
              across GST, ITR, TDS, and registration work.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Link
                to={workspacePath}
                className="rounded-full bg-orange-500 px-6 py-3 text-sm font-semibold text-white transition hover:bg-orange-600"
              >
                Get Started
              </Link>
              <Link
                to="/login"
                className="rounded-full border border-white/40 bg-white/10 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/20"
              >
                Login
              </Link>
              <a
                href="#consultation"
                className="rounded-full border border-orange-300/60 bg-orange-500/10 px-6 py-3 text-sm font-semibold text-orange-100 transition hover:bg-orange-500/20"
              >
                Book Consultation
              </a>
            </div>

            <div className="mt-10 flex flex-wrap gap-3">
              {serviceLinks.map((service) => (
                <a
                  key={service.id}
                  href={`#${service.id}`}
                  className="rounded-full border border-white/20 bg-slate-900/20 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-slate-100 transition hover:bg-white/20"
                >
                  {service.label}
                </a>
              ))}
            </div>
          </div>
        </div>
        <div className="hidden md:block md:max-w-[600px] m-auto md:max-h-[600px]">
          <img className=""
            src="https://www.kanakkupillai.com/storage/2576/about-7.png"
            alt=""
          />
        </div>
      </div>
     
    </section>
  );
}
