
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

export default function About() {
  return (
    <section
      id="about"
      className="relative bg-[#F3F0E9] py-28 md:py-36 px-6 lg:px-10 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto">

        {/* Section Label */}
        <div className="flex items-center gap-4 mb-16">
          <span className="w-10 h-px bg-[#B99A68]" />

          <span className="text-[#947345] text-[10px] md:text-xs font-semibold uppercase tracking-[0.3em]">
            The Person Behind The Experience
          </span>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 xl:gap-24 items-center">

          {/* LEFT VISUAL */}
          <div className="relative">

            <div className="relative bg-[#101C2C] min-h-[480px] md:min-h-[580px] overflow-hidden flex flex-col justify-between p-8 md:p-12">

              {/* Decorative Background */}
              <div className="absolute inset-0 opacity-[0.08]"
                style={{
                  backgroundImage:
                    "linear-gradient(90deg, #ffffff 1px, transparent 1px), linear-gradient(#ffffff 1px, transparent 1px)",
                  backgroundSize: "60px 60px",
                }}
              />

              <div className="absolute -right-20 -bottom-20 w-80 h-80 rounded-full border border-[#C5A46D]/30" />

              <div className="absolute -right-10 -bottom-10 w-60 h-60 rounded-full border border-[#C5A46D]/20" />

              {/* Top Content */}
              <div className="relative z-10">
                <span className="text-[#C5A46D] text-[10px] uppercase tracking-[0.3em]">
                  Professional Philosophy
                </span>

                <div className="w-12 h-px bg-[#C5A46D] mt-6" />
              </div>

              {/* Main Statement */}
              <div className="relative z-10 my-12">
                <h3 className="font-serif text-5xl md:text-6xl xl:text-7xl text-[#F3F0E9] leading-[1.1]">
                  From
                  <br />
                  <span className="italic text-[#C5A46D]">
                    Engineering
                  </span>
                  <br />
                  to Enterprise.
                </h3>

                <p className="text-white/50 text-sm leading-7 max-w-xs mt-8">
                  A professional journey shaped by engineering,
                  financial insight, and business leadership.
                </p>
              </div>

              {/* Bottom Content */}
              <div className="relative z-10 flex items-end justify-between border-t border-white/15 pt-6">
                <div>
                  <p className="text-white text-sm font-medium">
                    Danny Qubain
                  </p>

                  <p className="text-white/40 text-xs mt-2 tracking-wider">
                    BSCE · MCE · CM&AA
                  </p>
                </div>

                <span className="font-serif italic text-5xl text-[#C5A46D]/70">
                  DQ
                </span>
              </div>

            </div>

            {/* Decorative Frame */}
            <div className="absolute -bottom-4 -left-4 w-24 h-24 border-l border-b border-[#B99A68]" />

          </div>

          {/* RIGHT CONTENT */}
          <div>

            <span className="text-[#A88958] text-xs uppercase tracking-[0.2em] font-semibold">
              About Danny
            </span>

            <h2 className="font-serif text-4xl md:text-5xl xl:text-6xl text-[#101C2C] leading-[1.12] mt-6">
              A Career Built on
              <span className="italic text-[#A88958]">
                {" "}Vision & Experience.
              </span>
            </h2>

            <div className="w-14 h-px bg-[#B99A68] my-8" />

            <div className="space-y-6 text-[#101C2C]/65 text-sm md:text-base leading-8">

              <p>
                Danny Qubain is an international business advisor
                and deal maker whose professional background
                spans civil engineering, real estate, private
                lending, and mergers and acquisitions.
              </p>

              <p>
                His journey began with a strong academic foundation
                in civil engineering at North Carolina State
                University, where he earned both his bachelor's
                and master's degrees.
              </p>

              <p>
                Over the years, Danny has held leadership roles
                across real estate and business advisory,
                developing experience in complex transactions,
                business development, and international markets.
              </p>

            </div>

            {/* Professional Focus */}
            <div className="grid grid-cols-2 gap-6 border-t border-[#101C2C]/15 mt-10 pt-8">

              <div>
                <span className="text-[#A88958] text-[10px] uppercase tracking-[0.2em] font-semibold">
                  Background
                </span>

                <p className="text-[#101C2C] font-medium mt-3 text-sm">
                  Engineering & Finance
                </p>
              </div>

              <div>
                <span className="text-[#A88958] text-[10px] uppercase tracking-[0.2em] font-semibold">
                  Professional Focus
                </span>

                <p className="text-[#101C2C] font-medium mt-3 text-sm">
                  International Business
                </p>
              </div>

            </div>

            {/* CTA */}
            <Link
              href="#experience"
              className="inline-flex items-center gap-4 text-[#101C2C] text-xs uppercase tracking-[0.18em] font-semibold mt-10 group"
            >
              Discover His Journey

              <span className="w-9 h-9 rounded-full border border-[#B99A68] flex items-center justify-center group-hover:bg-[#B99A68] transition-colors">
                <ArrowUpRight
                  size={16}
                  className="group-hover:text-white transition-colors"
                />
              </span>
            </Link>

          </div>

        </div>
      </div>
    </section>
  );
}
