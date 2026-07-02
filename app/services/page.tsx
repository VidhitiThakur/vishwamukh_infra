import Link from "next/link";

const services = [
  {
    title: "Ready Mix Concrete (RMC)",
    description:
      "High-quality Ready Mix Concrete for residential, commercial, industrial, and infrastructure projects.",
    icon: "🏗️",
  },
  {
    title: "Infrastructure Development",
    description:
      "Comprehensive infrastructure solutions with reliable execution and superior construction quality.",
    icon: "🏢",
  },
  {
    title: "Commercial Projects",
    description:
      "Concrete supply and structural support for commercial buildings, offices, malls, and business parks.",
    icon: "🏬",
  },
  {
    title: "Residential Projects",
    description:
      "Reliable concrete solutions for apartments, villas, housing societies, and residential townships.",
    icon: "🏠",
  },
  {
    title: "Industrial Construction",
    description:
      "Strong and durable concrete for factories, warehouses, manufacturing plants, and industrial facilities.",
    icon: "🏭",
  },
  {
    title: "On-Time Concrete Delivery",
    description:
      "Efficient logistics with transit mixers ensuring timely delivery to every construction site.",
    icon: "🚚",
  },
];

export default function ServicesPage() {
  return (
    <main>

      {/* HERO */}
      <section className="bg-[#0B2C4D] text-white py-24 text-center">
        <h1 className="text-5xl font-bold">Our Services</h1>

        <p className="mt-6 text-xl max-w-3xl mx-auto">
          Delivering premium Ready Mix Concrete and infrastructure solutions
          with quality, reliability, and excellence.
        </p>
      </section>

      {/* SERVICES */}
      <section className="py-24 bg-gray-50">

        <div className="max-w-7xl mx-auto px-6">

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">

            {services.map((service, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition duration-300 p-8"
              >
                <div className="text-5xl">{service.icon}</div>

                <h2 className="text-2xl font-bold text-blue-900 mt-6">
                  {service.title}
                </h2>

                <p className="text-gray-600 mt-4 leading-7">
                  {service.description}
                </p>
              </div>
            ))}

          </div>

        </div>

      </section>

      {/* CTA */}
      <section className="bg-blue-900 text-white py-20 text-center">

        <h2 className="text-4xl font-bold">
          Looking for Reliable Concrete Solutions?
        </h2>

        <p className="mt-5 text-lg">
          Contact our experts today for your next construction project.
        </p>

        <Link
          href="/contact"
          className="inline-block mt-8 bg-orange-500 hover:bg-orange-600 px-8 py-4 rounded-lg font-semibold transition"
        >
          Get a Quote
        </Link>

      </section>

    </main>
  );
}