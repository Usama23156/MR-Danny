
"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowDown,
  ArrowUpRight,
  MapPin,
} from "lucide-react";

import { personalInfo } from "@/data/portfolio";

export default function Hero() {
  return (
    <section className="relative min-h-screen bg-[#101C2C] overflow-hidden flex items-center pt-28 pb-20">

      {/* Background Effects */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-[700px] h-[700px] bg-[#C5A46D]/[0.06] blur-[160px] rounded-full" />

        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-[#28415B]/30 blur-[140px] rounded-full" />

        <div className="absolute inset-0 opacity-[0.035]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.2) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.2) 1px, transparent 1px)",
            backgroundSize: "80px 80px",
          }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto w-full px-6 lg:px-10">

        <div className="grid lg:grid-cols-[1.05fr_0.95fr] gap-16 xl:gap-20 items-center">

          {/* LEFT CONTENT */}
          <motion.div
            initial={{ opacity: 0, x: -35 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, ease: "easeOut" }}
            className="order-2 lg:order-1"
          >

            {/* Eyebrow */}
            <div className="flex items-center gap-3 mb-8">
              <span className="w-10 h-px bg-[#C5A46D]" />

              <span className="text-[#C5A46D] uppercase tracking-[0.3em] text-[10px] md:text-xs font-semibold">
                International Business Advisory
              </span>
            </div>

            {/* Name */}
            <h1 className="font-serif text-6xl sm:text-7xl xl:text-[88px] leading-[0.95] tracking-tight text-[#F5F3EE]">
              Danny
              <br />
              <span className="text-[#C5A46D] italic">
                Qubain.
              </span>
            </h1>

            {/* Credentials */}
            <p className="text-white/40 text-xs tracking-[0.25em] uppercase mt-8">
              {personalInfo.credentials}
            </p>

            {/* Professional Title */}
            <h2 className="text-white/90 text-xl md:text-2xl xl:text-[27px] leading-relaxed mt-5 max-w-xl">
              International Business Advisor
              <span className="text-[#C5A46D]"> & </span>
              Deal Maker
            </h2>

            {/* Description */}
            <p className="text-white/50 text-sm md:text-base leading-8 mt-5 max-w-lg">
              Connecting business vision with strategic opportunities
              across mergers and acquisitions, real estate, and
              international markets.
            </p>

            {/* CTA */}
            <div className="flex flex-wrap items-center gap-4 mt-10">

              <Link
                href="#expertise"
                className="group inline-flex items-center gap-4 bg-[#C5A46D] text-[#101C2C] px-7 py-4 text-[11px] font-semibold uppercase tracking-[0.16em] hover:bg-[#D8BC8E] transition-all duration-300"
              >
                Explore Expertise

                <ArrowUpRight
                  size={17}
                  className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform"
                />
              </Link>

              <Link
                href="#contact"
                className="group inline-flex items-center gap-3 border border-white/20 text-white px-7 py-4 text-[11px] font-semibold uppercase tracking-[0.16em] hover:border-[#C5A46D] hover:text-[#C5A46D] transition-all duration-300"
              >
                Get In Touch

                <ArrowUpRight size={16} />
              </Link>

            </div>

            {/* Location */}
            <div className="flex items-center gap-3 mt-12 text-white/40">
              <MapPin size={15} className="text-[#C5A46D]" />

              <span className="text-xs tracking-wider">
                Miami, Florida, USA
              </span>

              <span className="w-1 h-1 rounded-full bg-[#C5A46D]" />

              <span className="text-xs tracking-wider">
                Global Business Network
              </span>
            </div>

          </motion.div>

          {/* RIGHT IMAGE */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 1,
              delay: 0.2,
              ease: "easeOut",
            }}
            className="order-1 lg:order-2 flex justify-center lg:justify-end"
          >

            <div className="relative w-full max-w-[460px]">

              {/* Decorative Frame */}
              <div className="absolute -top-5 -right-5 w-full h-full border border-[#C5A46D]/40" />

              {/* Image */}
              <div className="relative aspect-[4/5] overflow-hidden bg-[#17283B] border border-white/10">

                <Image
                  src="/images/danny.jpeg"
                  alt="Danny Qubain - International Business Advisor"
                  fill
                  priority
                  sizes="(max-width: 1024px) 90vw, 460px"
                  className="object-cover object-center"
                />

                {/* Image Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#101C2C]/50 via-transparent to-transparent" />

              </div>

              {/* Experience Card */}
              <div className="absolute -bottom-8 -left-5 md:-left-10 bg-[#F3F0E9] p-6 md:p-7 shadow-2xl max-w-[220px]">

                <span className="block text-[#A88958] text-[10px] uppercase tracking-[0.2em] font-semibold">
                  Professional Experience
                </span>

                <div className="flex items-baseline gap-2 mt-2">
                  <span className="text-[#101C2C] text-5xl font-serif">
                    25+
                  </span>

                  <span className="text-[#101C2C]/60 text-xs">
                    Years
                  </span>
                </div>

                <p className="text-[#101C2C]/60 text-xs mt-2 leading-5">
                  In Real Estate & Business
                </p>

              </div>

              {/* Decorative Corner */}
              <div className="absolute -bottom-5 -right-5 w-20 h-20 border-r border-b border-[#C5A46D]" />

            </div>

          </motion.div>

        </div>

        {/* Bottom Scroll Indicator */}
        <div className="hidden lg:flex items-center gap-4 mt-28 text-white/30">
          <span className="text-[10px] tracking-[0.25em] uppercase">
            Scroll to discover
          </span>

          <div className="w-14 h-px bg-white/20" />

          <ArrowDown
            size={15}
            className="text-[#C5A46D] animate-bounce"
          />
        </div>

      </div>

    </section>
  );
}
