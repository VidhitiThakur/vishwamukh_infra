import Image from "next/image";
import Link from "next/link";

const plants = [
  {
    name: "Unit 1 - Bhokarpada",
    image: "/images/plants/unit1(bhokarpada).jpg",
    machine: "Schwing Stetter CP30",
    capacity: "30 m³/hr",
    location: "Bhokarpada, Panvel",
    description:
      "Equipped with Schwing Stetter CP30 batching plant, this unit ensures high-quality Ready Mix Concrete production for residential and commercial developments.",
    map: "https://www.google.com/maps?q=18.9131455,73.2025906&z=15&output=embed",
  },
  {
    name: "Unit 2 - Shirdhon",
    image: "/images/plants/unit2(shirdhon).jpg",
    machine: "KYB Conmat CP45",
    capacity: "45 m³/hr",
    location: "Shirdhon, Panvel",
    description:
      "Strategically located to serve the Panvel region with consistent concrete production and timely project delivery.",
    map: "https://www.google.com/maps?q=Shirdhon%20Panvel&z=15&output=embed",
  },
  {
    name: "Unit 3 - JNPT",
    image: "/images/plants/unit3(jnpt).jpg",
    machine: "KYB Conmat M1.25",
    capacity: "75 m³/hr",
    location: "JNPT, Navi Mumbai",
    description:
      "A high-capacity batching plant serving major infrastructure, industrial, and port-related developments.",
    map: "https://www.google.com/maps?q=JNPT%20Navi%20Mumbai&z=15&output=embed",
  },
  {
    name: "Unit 4 - JNPT",
    image: "/images/plants/unit4(jnpt).jpg",
    machine: "Venus VIST 30",
    capacity: "30 m³/hr",
    location: "JNPT, Navi Mumbai",
    description:
      "Designed for efficient Ready Mix Concrete production with dependable quality control and rapid dispatch.",
    map: "https://www.google.com/maps?q=JNPT%20Custom%20House%20Panvel&z=15&output=embed",
  },
  {
    name: "Unit 5 - Kon",
    image: "/images/plants/unit5(kon).jpg",
    machine: "Schwing Stetter M1",
    capacity: "60 m³/hr",
    location: "Kon, Panvel",
    description:
      "Supports large residential and commercial developments with modern batching technology and experienced operations.",
    map: "https://www.google.com/maps?q=Kon%20Panvel&z=15&output=embed",
  },
];

export default function Plants() {
  return (
    <main>

      {/* HERO */}
      <section className="bg-[#0B2C4D] text-white py-24 text-center">
        <div className="max-w-5xl mx-auto px-6">
          <h1 className="text-5xl font-bold">
            Our RMC Plants
          </h1>

          <p className="mt-6 text-xl text-gray-300">
            Five strategically located Ready Mix Concrete plants delivering
            reliable concrete solutions across Navi Mumbai, Panvel and nearby
            regions.
          </p>
        </div>
      </section>

     

      {/* PLANTS */}
      <section className="bg-slate-50 py-20">

        <div className="max-w-7xl mx-auto px-6 space-y-24">

          {plants.map((plant, index) => (

            <div
              key={plant.name}
              className="grid lg:grid-cols-2 gap-14 items-center"
            >

              {/* IMAGE LEFT */}
              {index % 2 === 0 && (
                <Image
                  src={plant.image}
                  alt={plant.name}
                  width={700}
                  height={450}
                  className="rounded-3xl shadow-xl hover:scale-105 transition duration-500"
                />
              )}

              {/* CONTENT */}
              <div>

                <span className="text-orange-500 font-semibold uppercase tracking-wider">
                  Ready Mix Concrete Plant
                </span>

                <h2 className="text-4xl font-bold text-[#0B2C4D] mt-3">
                  {plant.name}
                </h2>

                <p className="mt-6 text-gray-600 leading-8">
                  {plant.description}
                </p>

                <div className="mt-8 space-y-4 text-lg">

                  <p>
                    📍 <strong>Location:</strong> {plant.location}
                  </p>

                  <p>
                    ⚙ <strong>Machine:</strong> {plant.machine}
                  </p>

                  <p>
                    🏭 <strong>Production Capacity:</strong> {plant.capacity}
                  </p>

                </div>

                <div className="mt-8 rounded-2xl overflow-hidden shadow-lg">

                  <iframe
                    src={plant.map}
                    width="100%"
                    height="280"
                    loading="lazy"
                  ></iframe>

                </div>

                <Link
                  href="/contact"
                  className="inline-block mt-8 bg-orange-500 hover:bg-orange-600 text-white px-8 py-3 rounded-lg font-semibold transition"
                >
                  Contact for Supply
                </Link>

              </div>

              {/* IMAGE RIGHT */}
              {index % 2 === 1 && (
                <Image
                  src={plant.image}
                  alt={plant.name}
                  width={700}
                  height={450}
                  className="rounded-3xl shadow-xl hover:scale-105 transition duration-500"
                />
              )}

            </div>

          ))}

        </div>

      </section>

      {/* CTA */}
      <section className="bg-[#0B2C4D] text-white py-20">

        <div className="max-w-5xl mx-auto px-6 text-center">

          <h2 className="text-4xl font-bold">
            Need Reliable Ready Mix Concrete?
          </h2>

          <p className="mt-6 text-gray-300 text-lg">
            Our strategically located plants ensure timely delivery and
            consistent quality for every project.
          </p>

          <Link
            href="/contact"
            className="inline-block mt-8 bg-orange-500 hover:bg-orange-600 px-8 py-4 rounded-lg font-semibold transition"
          >
            Request a Quote
          </Link>

        </div>

      </section>

    </main>
  );
}