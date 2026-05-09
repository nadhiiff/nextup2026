import { useState } from "react";
import { NAV_LINKS } from "../data";
import logoNextUp from "../assets/logo-nextup-hijau.png";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="absolute top-4 left-4 right-4 z-50 bg-white rounded-full px-6 py-3 flex items-center justify-between shadow-lg md:px-10">
      <a href="#home">
        <img src={logoNextUp} alt="Next Up" className="h-8" />
      </a>

      <ul className="hidden md:flex items-center gap-8">
        {NAV_LINKS.map((link) => (
          <li key={link}>
            <a
              href={`#${link.toLowerCase()}`}
              className="text-sm font-semibold text-gray-700 hover:text-teal-600 transition-colors"
            >
              {link}
            </a>
          </li>
        ))}
      </ul>

      <a
        href="#pendaftaran"
        className="hidden md:inline-block bg-[#2b4a3c] text-white text-sm font-bold px-7 py-2.5 rounded-full hover:bg-[#1e3529] transition-colors"
      >
        Daftar
      </a>

      <button
        className="md:hidden text-gray-700 text-lg"
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Toggle menu"
      >
        {isOpen ? "✕" : "☰"}
      </button>

      {isOpen && (
        <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-2xl shadow-xl px-6 py-4 flex flex-col gap-3 md:hidden">
          {NAV_LINKS.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              onClick={() => setIsOpen(false)}
              className="text-sm font-semibold text-gray-700 hover:text-teal-600"
            >
              {link}
            </a>
          ))}
          <a
            href="#pendaftaran"
            onClick={() => setIsOpen(false)}
            className="bg-[#2b4a3c] text-white text-center py-2.5 rounded-full font-bold text-sm"
          >
            Daftar
          </a>
        </div>
      )}
    </nav>
  );
}
