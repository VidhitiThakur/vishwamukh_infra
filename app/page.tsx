import Hero from "./components/Hero";
import Link from "next/link";

export default function Home() {
  return (
    <main>

      <Hero />

      {/* COMPANY OVERVIEW */}

<section className="py-24 bg-white">

  <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">

    {/* LEFT IMAGE */}

    <div>
      <img
        src="/images/company/company.jpg"
        alt="Vishvamukh Infra"
        className="rounded-3xl shadow-2xl w-full"
      />
    </div>

    {/* RIGHT CONTENT */}

    <div>

      <span className="text-orange-500 font-semibold uppercase tracking-widest">
        About Our Company
      </span>

      <h2 className="text-5xl font-bold text-blue-900 mt-4">
        Building Infrastructure with Trust & Excellence
      </h2>

      <p className="mt-8 text-gray-600 leading-8">
        Vishvamukh Infra Solutions LLP is a leading Ready Mix Concrete (RMC)
        supplier and infrastructure development company serving Navi Mumbai,
        Panvel, and surrounding regions. With modern batching plants,
        experienced professionals, and a strong commitment to quality,
        we deliver reliable concrete solutions for residential,
        commercial, and industrial projects.
      </p>

      <div className="grid grid-cols-2 gap-6 mt-10">

        <div className="bg-blue-50 p-5 rounded-xl">
          <h3 className="text-3xl font-bold text-blue-900">20+</h3>
          <p className="text-gray-600">Years Experience</p>
        </div>

        <div className="bg-orange-50 p-5 rounded-xl">
          <h3 className="text-3xl font-bold text-orange-500">300+</h3>
          <p className="text-gray-600">Projects Delivered</p>
        </div>

      </div>

    </div>

  </div>

</section>

      {/* COMPANY STATS */}

      <section className="bg-[#0B2C4D] text-white py-20">

        <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-8 text-center">

          <div>
            <h2 className="text-5xl font-bold">20+</h2>
            <p className="mt-3">Years Experience</p>
          </div>

          <div>
            <h2 className="text-5xl font-bold">300+</h2>
            <p className="mt-3">Projects Completed</p>
          </div>

          <div>
            <h2 className="text-5xl font-bold">5</h2>
            <p className="mt-3">Operational Plants</p>
          </div>

          <div>
            <h2 className="text-5xl font-bold">50+</h2>
            <p className="mt-3">Transit Mixers</p>
          </div>

        </div>

      </section>

      {/* WHY CHOOSE US */}

      <section className="max-w-7xl mx-auto py-24 px-6">

        <h2 className="text-4xl font-bold text-center text-blue-900">
          Why Choose Vishvamukh Infra?
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mt-16">

          <div className="shadow-lg rounded-xl p-8 hover:shadow-2xl transition">
            <h3 className="font-bold text-xl">Quality Concrete</h3>
            <p className="mt-4 text-gray-600">
              Premium ready mix concrete manufactured using modern batching plants.
            </p>
          </div>

          <div className="shadow-lg rounded-xl p-8 hover:shadow-2xl transition">
            <h3 className="font-bold text-xl">5 Modern Plants</h3>
            <p className="mt-4 text-gray-600">
              Strategically located plants for faster delivery across the region.
            </p>
          </div>

          <div className="shadow-lg rounded-xl p-8 hover:shadow-2xl transition">
            <h3 className="font-bold text-xl">Expert Team</h3>
            <p className="mt-4 text-gray-600">
              Experienced engineers ensuring quality, safety and timely execution.
            </p>
          </div>

          <div className="shadow-lg rounded-xl p-8 hover:shadow-2xl transition">
            <h3 className="font-bold text-xl">On-Time Delivery</h3>
            <p className="mt-4 text-gray-600">
              Large fleet of transit mixers ensures dependable concrete delivery.
            </p>
          </div>

        </div>

      </section>

      {/* OUR SERVICES */}
<section className="bg-gray-50 py-24">

  <div className="max-w-7xl mx-auto px-6">

    <h2 className="text-4xl font-bold text-center text-blue-900">
      Our Services
    </h2>

    <p className="text-center text-gray-600 mt-4 max-w-3xl mx-auto">
      We deliver reliable Ready Mix Concrete solutions for residential,
      commercial, industrial and infrastructure projects with modern
      batching plants and advanced quality control.
    </p>

    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-16">

      <div className="bg-white rounded-2xl shadow-lg p-8 hover:-translate-y-2 hover:shadow-2xl transition">
        <div className="text-5xl">🏗️</div>
        <h3 className="text-2xl font-bold mt-5">
          Ready Mix Concrete
        </h3>
        <p className="mt-4 text-gray-600">
          High quality concrete manufactured using fully automated batching plants.
        </p>
      </div>

      <div className="bg-white rounded-2xl shadow-lg p-8 hover:-translate-y-2 hover:shadow-2xl transition">
        <div className="text-5xl">🚚</div>
        <h3 className="text-2xl font-bold mt-5">
          Transit Mixer Fleet
        </h3>
        <p className="mt-4 text-gray-600">
          Fast and timely concrete delivery using our dedicated fleet of transit mixers.
        </p>
      </div>

      <div className="bg-white rounded-2xl shadow-lg p-8 hover:-translate-y-2 hover:shadow-2xl transition">
        <div className="text-5xl">🏢</div>
        <h3 className="text-2xl font-bold mt-5">
          Infrastructure Projects
        </h3>
        <p className="mt-4 text-gray-600">
          Supplying concrete for residential towers, industries, ports and commercial projects.
        </p>
      </div>

    </div>

  </div>

</section>

{/* FEATURED PROJECTS */}

<section className="py-24">

  <div className="max-w-7xl mx-auto px-6">

    <h2 className="text-4xl font-bold text-center text-blue-900">
      Featured Projects
    </h2>

    <div className="grid md:grid-cols-3 gap-8 mt-16">

      <div className="rounded-xl overflow-hidden shadow-lg">
        <img
          src="/images/projects/godrej.jpg"
          className="h-64 w-full object-cover"
          alt="Godrej Project"
        />

        <div className="p-6">
          <h3 className="text-xl font-bold">
            Godrej Properties Phase 5
          </h3>
        </div>
      </div>

      <div className="rounded-xl overflow-hidden shadow-lg">
        <img
          src="/images/projects/hiranandani.jpg"
          className="h-64 w-full object-cover"
          alt="Hiranandani"
        />

        <div className="p-6">
          <h3 className="text-xl font-bold">
            Hiranandani Fortune City
          </h3>
        </div>
      </div>

      <div className="rounded-xl overflow-hidden shadow-lg">
        <img
          src="/images/projects/alvino.jpg"
          className="h-64 w-full object-cover"
          alt="Alvino"
        />

        <div className="p-6">
          <h3 className="text-xl font-bold">
            Alvino Infraproject
          </h3>
        </div>
      </div>

    </div>

  </div>

</section>

    </main>
  );
}