import Image from "next/image";

export default function About() {
  return (
    <main>

      {/* HERO */}
      <section className="bg-[#0B2C4D] text-white py-24">

        <div className="max-w-7xl mx-auto px-6 text-center">

          <h1 className="text-5xl font-bold">
            About Us
          </h1>

          <p className="mt-6 text-xl text-gray-300 max-w-4xl mx-auto">
            Delivering premium Ready Mix Concrete solutions with innovation,
            quality, and trust for over two decades.
          </p>

        </div>

      </section>

      {/* COMPANY OVERVIEW */}

      <section className="max-w-7xl mx-auto py-24 px-6">

        <div className="grid lg:grid-cols-2 gap-16 items-center">

          <div>

            <Image
              src="/images/company/company.jpg"
              alt="Company"
              width={700}
              height={500}
              className="rounded-2xl shadow-xl"
            />

          </div>

          <div>

            <h2 className="text-4xl font-bold text-blue-900">
              Who We Are
            </h2>

            <p className="mt-8 text-gray-600 leading-8">

              Vishvamukh Infra Solutions LLP is one of the leading Ready Mix
              Concrete manufacturers serving Navi Mumbai, Panvel,
              Uran and surrounding industrial regions.

            </p>

            <p className="mt-6 text-gray-600 leading-8">

              We combine advanced batching technology,
              strict quality control and experienced professionals
              to deliver reliable concrete solutions for residential,
              commercial, infrastructure and industrial projects.

            </p>

          </div>

        </div>

      </section>

      {/* VISION MISSION */}

      <section className="bg-gray-100 py-24">

        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-10">

          <div className="bg-white rounded-2xl shadow-lg p-10">

            <h2 className="text-3xl font-bold text-blue-900">
              Our Vision
            </h2>

            <p className="mt-6 text-gray-600 leading-8">

              To become India's most trusted Ready Mix Concrete company
              by delivering sustainable, innovative and quality-driven
              infrastructure solutions.

            </p>

          </div>

          <div className="bg-white rounded-2xl shadow-lg p-10">

            <h2 className="text-3xl font-bold text-blue-900">
              Our Mission
            </h2>

            <p className="mt-6 text-gray-600 leading-8">

              To provide premium concrete solutions through advanced
              technology, skilled professionals and customer-focused
              services while maintaining the highest quality standards.

            </p>

          </div>

        </div>

      </section>

      {/* LEADERSHIP TEAM */}

<section className="py-24 bg-white">

  <div className="max-w-7xl mx-auto px-6">

    <h2 className="text-4xl font-bold text-center text-blue-900">
      Leadership Team
    </h2>

    <p className="text-center text-gray-600 mt-4 max-w-3xl mx-auto">
      Meet the experienced professionals leading Vishvamukh Infra Solutions LLP
      with a commitment to quality, innovation and customer satisfaction.
    </p>

    <div className="mt-16 bg-gray-50 rounded-3xl shadow-xl overflow-hidden grid lg:grid-cols-2">

      {/* IMAGE */}

      <div>
        <img
          src="/images/founders/founders.jpg"
          alt="Leadership Team"
          className="w-full h-full object-cover"
        />
      </div>

      {/* CONTENT */}

      <div className="p-10 flex flex-col justify-center">

        <div className="mb-10">

          <h3 className="text-3xl font-bold text-blue-900">
            Mr. Hitendra Vishvanath Mhatre
          </h3>

          <p className="text-orange-500 font-semibold mt-2">
            Founder & Managing Partner
          </p>

          <p className="mt-4 text-gray-600 leading-8">
            With more than 20 years of experience in the Ready Mix Concrete
            industry, he has led Vishvamukh Infra Solutions LLP with a strong
            focus on quality, operational excellence, innovation, and long-term
            customer relationships.
          </p>

        </div>

        <hr className="my-6" />

        <div>

          <h3 className="text-3xl font-bold text-blue-900">
            Mr. Kedar Shriram Govilkar
          </h3>

          <p className="text-orange-500 font-semibold mt-2">
            Co-Founder
          </p>

          <p className="mt-4 text-gray-600 leading-8">
            He plays a key role in project execution, operations management,
            infrastructure planning, and ensuring timely delivery while
            maintaining the company's commitment to quality and reliability.
          </p>

        </div>

      </div>

    </div>

  </div>

</section>


      {/* CORE VALUES */}

      <section className="max-w-7xl mx-auto py-24 px-6">

        <h2 className="text-4xl font-bold text-center text-blue-900">

          Core Values

        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mt-16">

          <div className="shadow-lg rounded-xl p-8">
            <h3 className="text-xl font-bold">Quality</h3>
            <p className="mt-4 text-gray-600">
              Delivering superior Ready Mix Concrete consistently.
            </p>
          </div>

          <div className="shadow-lg rounded-xl p-8">
            <h3 className="text-xl font-bold">Safety</h3>
            <p className="mt-4 text-gray-600">
              Safe operations across all plants and project sites.
            </p>
          </div>

          <div className="shadow-lg rounded-xl p-8">
            <h3 className="text-xl font-bold">Innovation</h3>
            <p className="mt-4 text-gray-600">
              Modern technology for better construction solutions.
            </p>
          </div>

          <div className="shadow-lg rounded-xl p-8">
            <h3 className="text-xl font-bold">Customer Trust</h3>
            <p className="mt-4 text-gray-600">
              Building long-term relationships through reliability.
            </p>
          </div>

        </div>

      </section>

    </main>
  );
}