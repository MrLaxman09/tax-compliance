import { useState } from "react";
import { Link } from "react-router-dom";

export default function Cunsultaion() {
  // const [selectedService, setSelectedService] = useState(null);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    captcha: "",
  });
  // const servicesData = {
  //   "GST Registration":
  //     "Register your business under GST to comply with tax laws.",
  //   "GST Filing": "File your GST returns accurately and on time.",
  //   "Income Tax Filing": "Complete your ITR filing with expert support.",
  //   "TDS / TCS Filing": "Manage your TDS and TCS filings easily.",
  //   "Accounting & Bookkeeping": "Maintain financial records professionally.",
  //   "Company Registration": "Register your company legally in India.",
  //   "LLP Registration": "Start your LLP with ease.",
  //   "MSME Registration": "Get benefits under MSME schemes.",
  //   "Startup India": "Register your startup under Startup India scheme.",
  //   "Trademark Registration": "Protect your brand legally.",
  // };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = () => {
    if (formData.captcha !== "4") {
      alert("Captcha incorrect");
      return;
    }
    

  };

  return (
    <div className="p-10">
      {/* SERVICES LIST */}
      {/* <div className="grid grid-cols-3 gap-6">
        {Object.keys(servicesData).map((service) => (
          <p
            key={service}
            onClick={() => setSelectedService(service)}
            className="cursor-pointer hover:text-teal-600"
          >
            {service}
          </p>
        ))}
      </div> */}

      {/* MODAL */}
      {/* {selectedService && ( */}
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <div className="bg-white rounded-3xl w-[900px] grid grid-cols-1 overflow-hidden">
            {/* LEFT SIDE */}
            {/* <div className="p-8 bg-gray-50">
              <h2 className="text-xl font-semibold mb-4">{selectedService}</h2>
              <p className="text-sm text-gray-600">
                {servicesData[selectedService]}
              </p>
            </div> */}

            {/* RIGHT SIDE FORM */}
            <div className="p-8">
              <h2 className="text-lg font-semibold mb-4">
                Expert Consultation
              </h2>

              <input
                type="text"
                name="name"
                placeholder="Your Name"
                onChange={handleChange}
                className="w-full mb-3 px-4 py-2 border rounded-lg"
              />

              <input
                type="email"
                name="email"
                placeholder="Your Email"
                onChange={handleChange}
                className="w-full mb-3 px-4 py-2 border rounded-lg"
              />

              <input
                type="tel"
                name="phone"
                placeholder="Phone Number"
                onChange={handleChange}
                className="w-full mb-3 px-4 py-2 border rounded-lg"
              />

              {/* CAPTCHA */}
              <div className="mb-3">
                <p className="text-sm mb-1">2 + 2 = ?</p>
                <input
                  type="text"
                  name="captcha"
                  placeholder="Enter answer"
                  onChange={handleChange}
                  className="w-full px-4 py-2 border rounded-lg"
                />
              </div>

              <button
                onClick={handleSubmit}
                className="w-full bg-teal-600 text-white py-2 rounded-lg hover:bg-teal-700"
              >
                Submit
              </button>

              {/* CLOSE */}
              <Link to={"/"}
                className="mt-3 text-sm text-gray-500 underline"
              >
                Close
              </Link>
            </div>
          </div>
        </div>
      {/* )} */}
    </div>
  );
}
