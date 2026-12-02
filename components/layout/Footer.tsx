
import Link from "next/link";

const footerLinks = [
  { label: "About", href: "#about" },
  { label: "Expertise", href: "#expertise" },
  { label: "Experience", href: "#experience" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
];

export default function Footer() {
  return (
    <footer className="bg-[#101C2C] px-6 py-10 text-[#F3F0E9] md:px-12 lg:px-20">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
          <Link href="#home" className="w-fit">
            <h2 className="font-serif text-2xl tracking-wide">
              DANNY QUBAIN
            </h2>
            <p className="mt-1 text-[10px] tracking-[0.2em] text-[#B99A68]">
              INTERNATIONAL BUSINESS ADVISOR
            </p>
          </Link>

          <nav className="flex flex-wrap gap-x-6 gap-y-3">
            {footerLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="text-xs text-white/60 transition hover:text-[#B99A68]"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <Link
            href="https://www.linkedin.com/in/dannyqubain/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Danny Qubain on LinkedIn"
            className="text-[#B99A68] transition hover:text-white"
          >
            <svg
              width="21"
              height="21"
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M19 0h-14C2.24 0 0 2.24 0 5v14c0 2.76 2.24 5 5 5h14c2.76 0 5-2.24 5-5V5c0-2.76-2.24-5-5-5ZM7.12 20.45H3.56V9h3.56v11.45ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12Zm15.11 13.02h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.13 1.45-2.13 2.94v5.67H9.35V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.45v6.29Z" />
            </svg>
          </Link>
        </div>

        <div className="mt-9 border-t border-white/10 pt-6">
          <p className="text-xs text-white/40">
            ©  Danny Qubain. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
