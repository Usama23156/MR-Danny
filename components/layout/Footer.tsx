import Link from "next/link";
import { personalInfo } from "@/data/portfolio";

export default function Footer() {
  return (
    <footer className="bg-[#0B1420] border-t border-white/10 px-6 lg:px-10 py-10">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="text-center md:text-left">
          <Link href="/" className="text-white font-semibold tracking-widest">
            DANNY QUBAIN
          </Link>

          <p className="text-white/35 text-xs mt-2">
            International Business Advisor & Deal Maker
          </p>
        </div>

        <a
          href={personalInfo.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Danny Qubain on LinkedIn"
          className="text-white/50 hover:text-[#C5A46D] transition-colors"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="21"
            height="21"
            viewBox="0 0 24 24"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M19 0h-14c-2.76 0-5 2.24-5 5v14c0 2.76 2.24 5 5 5h14c2.76 0 5-2.24 5-5v-14c0-2.76-2.24-5-5-5zM8 19H5V9h3v10zM6.5 7.73a1.75 1.75 0 1 1 0-3.5 1.75 1.75 0 0 1 0 3.5zM20 19h-3v-5c0-1.2-.02-2.75-1.68-2.75-1.68 0-1.94 1.3-1.94 2.66V19h-3V9h2.88v1.37h.04c.4-.76 1.38-1.56 2.84-1.56 3.04 0 3.6 2 3.6 4.6V19z" />
          </svg>
        </a>

        <p className="text-white/30 text-xs">
          © {new Date().getFullYear()} Danny Qubain. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
