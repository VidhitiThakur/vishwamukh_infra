import Link from "next/link";

export default function ContactPage() {
  return (
    <main>

      {/* HERO */}
      <section className="bg-[#0B2C4D] text-white py-24 text-center">
        <div className="max-w-5xl mx-auto px-6">
          <h1 className="text-5xl font-bold">
            Contact Us
          </h1>

          <p className="mt-6 text-xl text-gray-300">
            We're here to help with your Ready Mix Concrete and infrastructure
            requirements. Get in touch with our team today.
          </p>
        </div>
      </section>

      {/* CONTACT */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16">

          {/* LEFT SIDE */}
          <div>

            <h2 className="text-4xl font-bold text-[#0B2C4D]">
              Let's Build Together
            </h2>

            <p className="mt-6 text-gray-600 leading-8">
              Whether you need Ready Mix Concrete for residential,
              commercial, industrial, or infrastructure projects,
              our experienced team is ready to provide reliable,
              high-quality concrete solutions tailored to your needs.
            </p>

            <div className="space-y-6 mt-10">

              {/* Address */}
              <div className="bg-white p-6 rounded-2xl shadow-md">

                <h3 className="text-xl font-bold text-[#0B2C4D]">
                  📍 Office Address
                </h3>

                <p className="mt-3 text-gray-600 leading-7">
                  C/o. Neelkanth Landmark,<br />
                  7th Floor, Office No. 705,<br />
                  Plot No. 365/1/2,<br />
                  Behind Orion Mall,<br />
                  Panvel, Navi Mumbai,<br />
                  Maharashtra - 410206
                </p>

              </div>

              {/* Phones */}
              <div className="bg-white p-6 rounded-2xl shadow-md">

                <h3 className="text-xl font-bold text-[#0B2C4D]">
                  📞 Contact Numbers
                </h3>

                <p className="mt-3 text-gray-600">
                  +91 9224314647
                </p>

                <p className="text-gray-600">
                  +91 8652520660
                </p>

              </div>

              {/* Email */}
              <div className="bg-white p-6 rounded-2xl shadow-md">

                <h3 className="text-xl font-bold text-[#0B2C4D]">
                  📧 Email Address
                </h3>

                <p className="mt-3 text-gray-600 break-all">
                  sbc.vishvamukh@gmail.com
                </p>

              </div>

            </div>

          </div>

          {/* RIGHT SIDE */}
          <div className="bg-white rounded-3xl shadow-xl p-10">

            <h2 className="text-3xl font-bold text-[#0B2C4D]">
              Send Us an Inquiry
            </h2>

            <p className="mt-3 text-gray-500">
              Fill out the form below and our team will contact you shortly.
            </p>

            <form className="mt-8 space-y-5">

              <input
                type="text"
                placeholder="Your Name"
                className="w-full border rounded-lg p-4 focus:outline-none focus:ring-2 focus:ring-orange-500"
              />

              <input
                type="email"
                placeholder="Email Address"
                className="w-full border rounded-lg p-4 focus:outline-none focus:ring-2 focus:ring-orange-500"
              />

              <input
                type="tel"
                placeholder="Phone Number"
                className="w-full border rounded-lg p-4 focus:outline-none focus:ring-2 focus:ring-orange-500"
              />

              <input
                type="text"
                placeholder="Project Location"
                className="w-full border rounded-lg p-4 focus:outline-none focus:ring-2 focus:ring-orange-500"
              />

              <textarea
                rows={5}
                placeholder="Tell us about your project requirements..."
                className="w-full border rounded-lg p-4 focus:outline-none focus:ring-2 focus:ring-orange-500"
              ></textarea>

              <button
                className="w-full bg-orange-500 hover:bg-orange-600 text-white py-4 rounded-lg font-semibold transition"
              >
                Send Inquiry
              </button>

            </form>

          </div>

        </div>
      </section>

      {/* GOOGLE MAP */}
      <section className="py-20 bg-white">

        <div className="max-w-7xl mx-auto px-6">

          <h2 className="text-4xl font-bold text-center text-[#0B2C4D] mb-10">
            Visit Our Office
          </h2>

          <div className="rounded-3xl overflow-hidden shadow-xl">

            <iframe
              src="https://www.google.com/maps?q=Neelkanth%20Landmark%20Panvel&z=16&output=embed"
              width="100%"
              height="500"
              loading="lazy"
            ></iframe>

          </div>

        </div>

      </section>

      {/* CTA */}
      <section className="bg-[#0B2C4D] text-white py-20">

        <div className="max-w-5xl mx-auto text-center px-6">

          <h2 className="text-4xl font-bold">
            Ready to Start Your Project?
          </h2>

          <p className="mt-6 text-gray-300 text-lg">
            Contact Vishvamukh Infra Solutions LLP today for dependable Ready
            Mix Concrete supply and expert infrastructure support.
          </p>

          <Link
            href="/projects"
            className="inline-block mt-8 bg-orange-500 hover:bg-orange-600 px-8 py-4 rounded-lg font-semibold transition"
          >
            View Our Projects
          </Link>

        </div>

      </section>

    </main>
  );
}