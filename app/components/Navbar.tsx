"use client";

import Image from "next/image";
import { useState } from "react";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const links = [
    { href: "#quien-soy", label: "Quién soy" },
    { href: "#servicios", label: "Servicios" },
    { href: "#testimonios", label: "Testimonios" },
    { href: "#contacto", label: "Contacto y turnos" },
  ];

  return (
    <header className="relative z-50 bg-[#FFFAF5] px-4 py-2 sm:px-6 lg:px-16">
      <div className="flex items-center justify-between gap-3">
        <a
          href="#inicio"
          onClick={() => setMenuOpen(false)}
          className="flex min-w-0 items-center gap-2 lg:h-14 lg:gap-3"
        >
          <Image
            src="/images/InShot-dharma.png"
            alt="Logo DHARMA"
            width={170}
            height={90}
            priority
            className="h-12 w-auto shrink-0 object-contain sm:h-16 lg:h-[105px]"
          />

          <span className="font-serif text-sm font-semibold leading-tight tracking-wide text-[#4B4A7E] sm:text-xl lg:text-2xl">
            DHARMA TERAPIAS HOLÍSTICAS
          </span>
        </a>

        <nav className="hidden items-center gap-5 font-sans text-sm font-semibold text-[#4B4A7E] lg:flex">
          {links.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>

        <button
          type="button"
          aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          onClick={() => setMenuOpen(!menuOpen)}
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#B8CDB0] text-[#2E2D55] lg:hidden"
        >
          <span className="text-2xl leading-none">
            {menuOpen ? "✕" : "☰"}
          </span>
        </button>
      </div>

      {menuOpen && (
        <nav
          id="mobile-menu"
          className="absolute left-0 right-0 top-full flex flex-col gap-1 border-t border-[#EBC9DD] bg-[#FFFAF5] px-5 py-4 font-sans font-semibold text-[#4B4A7E] shadow-lg lg:hidden"
        >
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="rounded-xl px-4 py-3 transition hover:bg-[#EBC9DD]"
            >
              {link.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}