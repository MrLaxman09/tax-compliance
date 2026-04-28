import { Link } from "react-router-dom";
import { serviceGroups } from "./homeData";

export default function ServicesSection() {
  return (
    <section id="services" className="bg-[#f8fafc] py-20 w-full mx-auto">
      <div className="max-w-7xl mx-auto px-4">
        {/* Heading */}
        <div className="text-center mb-14">
          <p className="text-teal-600 font-semibold tracking-widest text-sm uppercase">
            Our Services
          </p>
          <h2 className="text-4xl font-bold mt-3 text-gray-900">
            We Provide Best <span className="text-teal-600">Quality</span>{" "}
            Services
          </h2>
        </div>

        {/* Grid */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {serviceGroups.map((group) => (
            <div
              key={group.id}
              className="bg-white border border-teal-100 rounded-3xl p-6 h-[490px] flex flex-col"
            >
              {/* Title */}
              <h3 className="text-lg font-semibold text-gray-900 mb-6">
                {group.title}
              </h3>

              {/* Scroll Area */}
              <ul className="space-y-3 overflow-y-auto pr-2 px-3 custom-scroll">
                {group.services.map((service) => (
                  <li key={service.id}>
                    <Link
                      to={service.link || "/cunsultaion-form"}
                      className="group flex items-center gap-3 px-1 rounded-lg transition-all duration-200 hover:bg-gray-100"
                    >
                      {/* Arrow */}
                      <span className="text-teal-600 text-3xl leading-none">
                        »
                      </span>

                      {/* Text */}
                      <span className="text-lg text-gray-700 group-hover:text-gray-900">
                        {service.label}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
