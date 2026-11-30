
import Link from "next/link";

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Expertise", href: "#expertise" },
  { label: "Experience", href: "#experience" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-[#101C2C]/90 backdrop-blur-xl border-b border-white/10">
      <nav className="max-w-7xl mx-auto px-6 lg:px-10 h-20 flex items-center justify-between">
        <Link href="/" className="flex flex-col">
          <span className="text-white text-xl font-semibold tracking-wide">
            DANNY QUBAIN
          </span>
          <span className="text-[#C5A46D] text-[9px] tracking-[0.3em] uppercase">
            Business Advisor
          </span>
        </Link>

        <div className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-white/65 hover:text-[#C5A46D] transition-colors"
            >
              {link.label}
            </a>
          ))}
        </div>

        <a
          href="#contact"
          className="hidden sm:inline-flex items-center px-5 py-3 border border-[#C5A46D]/60 text-[#C5A46D] text-xs uppercase tracking-widest hover:bg-[#C5A46D] hover:text-[#101C2C] transition-all duration-300"
        >
          Get in Touch
        </a>
      </nav>
    </header>
  );
}
