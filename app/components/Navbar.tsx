"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const [scroll, setScroll] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setScroll(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const links = [
    { name: "Home", href: "/" },
    { name: "About", href: "/about" },
    { name: "Services", href: "/services" },
    { name: "Projects", href: "/projects" },
    { name: "Plants", href: "/plants" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
        scroll
          ? "bg-white/95 backdrop-blur-md shadow-lg py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto flex justify-between items-center px-4 sm:px-6">

        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 sm:gap-3 flex-1">

          <Image
  src="/images/logo/logo.jpg"
  alt="Vishvamukh Infra"
  width={60}
  height={60}
  className="w-12 h-12 sm:w-14 sm:h-14 lg:w-16 lg:h-16 rounded-full object-cover"
/>

          <div>
            <h1
              className={`font-bold text-sm sm:text-lg lg:text-xl ${
                scroll ? "text-[#0B2C4D]" : "text-white"
              }`}
            >
              Vishvamukh Infra
            </h1>

            <p
              className={`text-xs sm:text-sm ${
                scroll ? "text-gray-600" : "text-gray-200"
              }`}
            >
              Solutions LLP
            </p>
          </div>

        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-8">

          {links.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`font-medium transition duration-300 ${
                pathname === item.href
                  ? "text-orange-500"
                  : scroll
                  ? "text-gray-800 hover:text-orange-500"
                  : "text-white hover:text-orange-300"
              }`}
            >
              {item.name}
            </Link>
          ))}

        </nav>

        {/* Desktop Button */}
        <div className="hidden lg:block">
          <Link href="/contact">
            <button className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-full transition duration-300">
              Get Quote
            </button>
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
            onClick={() => setMenuOpen(!menuOpen)}
            className={`lg:hidden text-2xl p-2 ${
            scroll ? "text-[#0B2C4D]" : "text-white"
          }`}
        >
          ☰
        </button>

      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="lg:hidden bg-white shadow-lg">

          {links.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setMenuOpen(false)}
              className={`block px-6 py-4 border-b transition ${
                pathname === item.href
                  ? "text-orange-500 font-semibold"
                  : "text-gray-700 hover:bg-gray-100"
              }`}
            >
              {item.name}
            </Link>
          ))}

          <div className="p-5">
            <Link href="/contact">
              <button className="w-full bg-orange-500 hover:bg-orange-600 text-white py-3 rounded-full">
                Get Quote
              </button>
            </Link>
          </div>

        </div>
      )}
    </header>
  );
}