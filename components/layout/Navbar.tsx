
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, X, ArrowUpRight } from "lucide-react";

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Expertise", href: "#expertise" },
  { label: "Experience", href: "#experience" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-white/10 bg-[#101C2C]/95 py-3 shadow-lg backdrop-blur-lg"
          : "bg-transparent py-5"
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 md:px-12 lg:px-20">
        {/* Logo */}
        <Link
          href="#home"
          onClick={closeMenu}
          className="relative z-50"
        >
          <h1 className="font-serif text-xl tracking-wide text-white md:text-2xl">
            DANNY QUBAIN
          </h1>
          <p className="mt-1 text-[9px] tracking-[0.22em] text-[#B99A68]">
            BUSINESS ADVISOR
          </p>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-8 lg:flex">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="text-xs tracking-wide text-white/70 transition hover:text-[#B99A68]"
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* Desktop CTA */}
        <Link
          href="#contact"
          className="hidden items-center gap-2 bg-[#B99A68] px-5 py-3 text-xs font-semibold text-[#101C2C] transition hover:bg-[#D1B786] lg:inline-flex"
        >
          Let's Talk
          <ArrowUpRight size={15} />
        </Link>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          className="relative z-50 text-white lg:hidden"
        >
          {menuOpen ? <X size={25} /> : <Menu size={25} />}
        </button>
      </nav>

      {/* Mobile Navigation */}
      <div
        className={`absolute left-0 right-0 top-full overflow-hidden border-b border-white/10 bg-[#101C2C] transition-all duration-300 lg:hidden ${
          menuOpen
            ? "visible max-h-[420px] opacity-100"
            : "invisible max-h-0 opacity-0"
        }`}
      >
        <div className="flex flex-col px-6 py-5">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              onClick={closeMenu}
              className="border-b border-white/10 py-4 text-sm text-white/80 transition hover:text-[#B99A68]"
            >
              {link.label}
            </Link>
          ))}

          <Link
            href="#contact"
            onClick={closeMenu}
            className="mt-5 flex items-center justify-center gap-2 bg-[#B99A68] px-5 py-4 text-sm font-semibold text-[#101C2C]"
          >
            Let's Talk
            <ArrowUpRight size={16} />
          </Link>
        </div>
      </div>
    </header>
  );
}
