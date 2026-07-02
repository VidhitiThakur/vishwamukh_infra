import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-[#0B2C4D] text-white">

      <div className="max-w-7xl mx-auto px-6 py-16 grid lg:grid-cols-4 gap-10">

        {/* Company */}
        <div>

          <img
            src="/images/logo/logo.jpg"
            alt="Vishvamukh Infra"
            className="h-20 w-auto"
          />

          <p className="mt-6 text-gray-300 leading-7">
            Vishvamukh Infra Solutions LLP is a trusted Ready Mix Concrete
            supplier providing reliable concrete solutions for residential,
            commercial and industrial projects.
          </p>

        </div>

        {/* Links */}
        <div>

          <h3 className="text-xl font-semibold mb-5">
            Quick Links
          </h3>

          <ul className="space-y-3 text-gray-300">

            <li><Link href="/">Home</Link></li>

            <li><Link href="/about">About</Link></li>

            <li><Link href="/services">Services</Link></li>

            <li><Link href="/projects">Projects</Link></li>

            <li><Link href="/plants">Plants</Link></li>

            <li><Link href="/contact">Contact</Link></li>

          </ul>

        </div>

        {/* Services */}
        <div>

          <h3 className="text-xl font-semibold mb-5">
            Services
          </h3>

          <ul className="space-y-3 text-gray-300">

            <li>Ready Mix Concrete</li>

            <li>Infrastructure Development</li>

            <li>Commercial Projects</li>

            <li>Residential Projects</li>

            <li>Industrial Construction</li>

          </ul>

        </div>

        {/* Contact */}
        <div>

          <h3 className="text-xl font-semibold mb-5">
            Contact
          </h3>

          <p className="text-gray-300">
            📞 +91 9224314647
          </p>

          <p className="mt-2 text-gray-300">
            📞 +91 8652520660
          </p>

          <p className="mt-2 text-gray-300 break-all">
            📧 sbc.vishvamukh@gmail.com
          </p>

          <p className="mt-4 text-gray-300 leading-7">
            C/o. Neelkanth Landmark,
            Office 705, plot no. 365/1/2,
            Behind Orion Mall,
            Panvel,Navi Mumbai - 410206
          </p>   

        </div>

      </div>

      <div className="border-t border-gray-700">

        <div className="max-w-7xl mx-auto px-6 py-6 flex flex-col md:flex-row justify-between items-center">

          <p className="text-gray-400">
            © 2026 Vishvamukh Infra Solutions LLP. All Rights Reserved.
          </p>

          <p className="text-gray-400 mt-3 md:mt-0">
            Designed & Developed by DigiFine Academy
          </p>

        </div>

      </div>

    </footer>
  );
}