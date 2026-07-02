"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

export default function Hero() {
  const [text, setText] = useState("");

  const fullText = "Building Strong Infrastructure for the Future";

  useEffect(() => {
    let i = 0;

    const interval = setInterval(() => {
      setText(fullText.slice(0, i));
      i++;

      if (i > fullText.length) clearInterval(interval);
    }, 40);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center text-center text-white overflow-hidden">

      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-r from-blue-950 via-[#0B2C4D] to-blue-700"></div>

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-5 sm:px-8">

        <h1 className="font-bold leading-tight text-4xl sm:text-5xl lg:text-6xl">
          {text}
        </h1>

        <p className="mt-6 text-base sm:text-lg lg:text-xl text-gray-200">
          Trusted RMC Supplier in Navi Mumbai & Panvel
        </p>

        {/* Buttons */}
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">

          <Link href="/projects">
            <button className="w-60 sm:w-auto bg-orange-500 hover:bg-orange-600 transition px-8 py-3 rounded-lg font-semibold shadow-lg">
              View Projects
            </button>
          </Link>

          <Link href="/contact">
            <button className="w-60 sm:w-auto border-2 border-white hover:bg-white hover:text-[#0B2C4D] transition px-8 py-3 rounded-lg font-semibold">
              Contact Us
            </button>
          </Link>

        </div>

      </div>

    </section>
  );
}