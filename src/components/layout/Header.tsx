"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";

export default function Header() {
  const [open, setOpen] = useState(false);

  const links = [
    { href: "/", label: "Inicio" },
    { href: "/monitores", label: "Monitores" },
    { href: "/reviews", label: "Reviews" },
    { href: "/sobre-nosotros", label: "Sobre nosotros" },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-neutral-200/80 bg-white/80 backdrop-blur-xl">
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-6">
        {/* Logo */}
        <Link
          href="/"
          className="flex items-center gap-3"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-xl shadow-lg">
            <img
              src="/favicon.ico"
              alt="Logo"
              className="h-full w-full"
            />
          </div>

          <div>
            <p className="text-lg font-black tracking-tight">
              Los Mejores Monitores
            </p>

            <p className="-mt-1 text-xs text-neutral-500">
              Reviews y comparativas
            </p>
          </div>
        </Link>

        {/* Navegación escritorio */}
        <nav className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="font-medium text-neutral-700 transition hover:text-indigo-600"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Botón móvil */}
        <button
          onClick={() => setOpen(!open)}
          className="rounded-xl p-2 transition hover:bg-neutral-100 md:hidden"
          aria-label="Abrir menú"
        >
          {open ? (
            <X size={28} />
          ) : (
            <Menu size={28} />
          )}
        </button>
      </div>

      {/* Menú móvil */}
      <div
        className={`overflow-hidden border-t border-neutral-200 bg-white transition-all duration-300 md:hidden ${
          open ? "max-h-80" : "max-h-0"
        }`}
      >
        <nav className="flex flex-col py-3">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="px-6 py-3 font-medium text-neutral-700 transition hover:bg-neutral-100 hover:text-indigo-600"
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}