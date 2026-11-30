import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { personalInfo } from "@/data/portfolio";
import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative min-h-screen bg-[#101C2C] overflow-hidden flex items-center pt-28">
      {/* Background Effects */}
      <div className="absolute top-0 right-0 w-150 h-150 bg-[#C5A46D]/[0.07] blur-[150px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto w-full px-6 lg:px-10 py-20 grid lg:grid-cols-2 gap-16 items-center relative z-10">
        {/* Content */}
        <div className="order-2 lg:order-1">
          <span className="text-[#C5A46D] uppercase tracking-[0.3em] text-xs font-semibold">
            International Business Advisory
          </span>

          <h1 className="text-5xl sm:text-6xl xl:text-7xl font-semibold text-[#F5F3EE] mt-7 leading-[1.1]">
            Danny
            <br />
            <span className="text-[#C5A46D]">Qubain.</span>
          </h1>

          <p className="text-white/60 text-sm tracking-widest mt-6">
            {personalInfo.credentials}
          </p>

          <h2 className="text-xl md:text-2xl text-white/90 mt-5 leading-relaxed max-w-xl">
            {personalInfo.title}
          </h2>

          <p className="text-white/50 leading-8 mt-5 max-w-lg">
            {personalInfo.subtitle}
          </p>

          <div className="flex flex-wrap gap-4 mt-10">
            <Link
              href="#expertise"
              className="inline-flex items-center gap-3 bg-[#C5A46D] text-[#101C2C] px-7 py-4 text-xs uppercase tracking-widest font-semibold hover:bg-[#D5B987] transition-colors"
            >
              Explore Expertise
              <ArrowUpRight size={16} />
            </Link>

            <Link
              href="#contact"
              className="inline-flex items-center gap-3 border border-white/20 text-white px-7 py-4 text-xs uppercase tracking-widest hover:border-[#C5A46D] hover:text-[#C5A46D] transition-colors"
            >
              Get in Touch
            </Link>
          </div>

          <div className="mt-16 flex items-center gap-3 text-white/35 text-xs uppercase tracking-widest">
            <ArrowDown size={16} className="text-[#C5A46D]" />
            Scroll to discover
          </div>
        </div>

        {/* Danny's Portrait */}
        <div className="order-1 lg:order-2 flex justify-center lg:justify-end">
          <div className="relative w-full max-w-110 aspect-4/5">
            <div className="absolute -top-5 -right-5 w-full h-full border border-[#C5A46D]/40" />

            <div className="relative w-full h-full bg-[#17283B] border border-white/10 overflow-hidden">
              <Image
                src="/images/danny.jpeg"
                alt="Danny Qubain - International Business Advisor"
                fill
                priority
                sizes="(max-width: 1024px) 90vw, 440px"
                className="object-cover object-center"
              />
            </div>

            <div className="absolute -bottom-5 -left-5 w-24 h-24 border-l border-b border-[#C5A46D]" />
          </div>
        </div>
      </div>
    </section>
  );
}
