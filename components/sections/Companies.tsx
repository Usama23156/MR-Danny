
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { companies } from "@/data/portfolio";

export default function Companies() {
  return (
    <section
      id="companies"
      className="bg-[#101C2C] py-28 md:py-36 px-6 lg:px-10"
    >
      <div className="max-w-7xl mx-auto">

        {/* Section Header */}
        <div className="flex items-center gap-4 mb-8">
          <span className="w-10 h-px bg-[#C5A46D]" />

          <span className="text-[#C5A46D] text-xs uppercase tracking-[0.3em] font-semibold">
            Business & Ventures
          </span>
        </div>

        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-16">

          <h2 className="font-serif text-4xl md:text-6xl text-[#F3F0E9] max-w-2xl leading-tight">
            Businesses Built on
            <span className="text-[#C5A46D] italic">
              {" "}Experience.
            </span>
          </h2>

          <p className="text-white/50 leading-8 max-w-md">
            A professional journey shaped by leadership across
            business advisory, real estate, and financing.
          </p>

        </div>

        {/* Companies Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">

          {companies.map((company) => (
            <article
              key={company.number}
              className="group bg-[#17283B] border border-white/10 hover:border-[#C5A46D]/50 transition-all duration-500"
            >

              {/* Image */}
              <div className="relative aspect-[16/10] overflow-hidden bg-[#20364D]">

                <Image
                  src={company.image}
                  alt={company.name}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover opacity-75 group-hover:scale-105 group-hover:opacity-100 transition-all duration-700"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-[#101C2C]/80 to-transparent" />

                

              </div>

              {/* Content */}
              <div className="p-7 md:p-8">

                <span className="text-[#C5A46D] text-[10px] uppercase tracking-[0.2em] font-semibold">
                  {company.category}
                </span>

                <h3 className="font-serif text-2xl text-white mt-4 leading-snug">
                  {company.name}
                </h3>

                <p className="text-white/40 text-xs mt-3">
                  {company.role}
                </p>

                <p className="text-white/55 text-sm leading-7 mt-6">
                  {company.description}
                </p>

                {company.website ? (
                  <a
                    href={company.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-3 mt-8 text-[#C5A46D] text-xs uppercase tracking-widest font-semibold hover:text-white transition-colors"
                  >
                    Visit Website
                    <ArrowUpRight size={16} />
                  </a>
                ) : (
                  <span className="inline-flex items-center gap-3 mt-8 text-white/30 text-xs uppercase tracking-widest">
                    Professional Venture
                  </span>
                )}

              </div>

            </article>
          ))}

        </div>

      </div>
    </section>
  );
}
