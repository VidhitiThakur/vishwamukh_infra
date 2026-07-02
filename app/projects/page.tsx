import Image from "next/image";

const projects = [
  {
    title: "Godrej Properties - Phase 5",
    image: "/images/projects/godrej.jpg",
    location: "Panvel, Maharashtra",
    description:
      "Ready Mix Concrete supplied for premium residential tower development with consistent quality and timely delivery.",
  },
  {
    title: "Hiranandani Fortune City",
    image: "/images/projects/hiranandani.jpg",
    location: "Panvel, Maharashtra",
    description:
      "Concrete solutions provided for large-scale residential infrastructure and township development.",
  },
  {
    title: "Hiranandani Club House",
    image: "/images/projects/hiranandani-clubhouse.jpg",
    location: "Panvel, Maharashtra",
    description:
      "RMC supplied for premium clubhouse construction with superior finish and strength.",
  },
  {
    title: "Alvino Infraproject Pvt. Ltd.",
    image: "/images/projects/alvino.jpg",
    location: "Navi Mumbai",
    description:
      "Infrastructure concrete work executed with high-quality materials and efficient project support.",
  },
  {
    title: "Aegis Plot A2",
    image: "/images/projects/aegis.jpg",
    location: "JNPT, Navi Mumbai",
    description:
      "Concrete supply and construction support for industrial infrastructure development.",
  },
];

export default function ProjectsPage() {
  return (
    <main>

      {/* HERO */}
      <section className="bg-[#0B2C4D] text-white py-24 text-center">

        <h1 className="text-5xl font-bold">
          Our Major Projects
        </h1>

        <p className="mt-5 text-xl text-gray-300 max-w-3xl mx-auto">
          Delivering quality Ready Mix Concrete for residential,
          commercial and industrial developments.
        </p>

      </section>

      {/* PROJECTS */}
      <section className="py-20 bg-slate-50">

        <div className="max-w-7xl mx-auto px-6">

          <div className="grid lg:grid-cols-2 gap-10">

            {projects.map((project, index) => (

              <div
                key={index}
                className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition duration-300"
              >

                <Image
                  src={project.image}
                  alt={project.title}
                  width={700}
                  height={450}
                  className="w-full h-72 object-cover"
                />

                <div className="p-8">

                  <h2 className="text-2xl font-bold text-[#0B2C4D]">
                    {project.title}
                  </h2>

                  <p className="text-orange-500 font-medium mt-2">
                    📍 {project.location}
                  </p>

                  <p className="text-gray-600 mt-5 leading-7">
                    {project.description}
                  </p>

                </div>

              </div>

            ))}

          </div>

        </div>

      </section>

    </main>
  );
}