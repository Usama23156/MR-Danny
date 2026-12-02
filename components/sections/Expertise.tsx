
import { ArrowUpRight } from "lucide-react";
import { expertise } from "@/data/portfolio";

export default function Expertise() {
  return (
    <section
      id="expertise"
      className="bg-[#F3F0E9] py-28 md:py-36 px-6 lg:px-10"
    >
      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <div className="flex items-center gap-4 mb-8">
          <span className="w-10 h-px bg-[#B99A68]" />

          <span className="text-[#947345] text-xs uppercase tracking-[0.3em] font-semibold">
            Areas of Expertise
          </span>
        </div>

        <div className="grid lg:grid-cols-2 gap-10 lg:gap-20 mb-16">

          <h2 className="font-serif text-4xl md:text-6xl text-[#101C2C] leading-tight">
            Knowledge That
            <br />
            <span className="italic text-[#A88958]">
              Creates Opportunity.
            </span>
          </h2>

          <p className="text-[#101C2C]/60 leading-8 max-w-md lg:ml-auto self-end">
            Combining experience across business transactions,
            real estate, financial solutions, and international
            business advisory.
          </p>

        </div>

        {/* Expertise Grid */}
        <div className="grid md:grid-cols-2 border-t border-[#101C2C]/15">

          {expertise.map((item) => (
            <article
              key={item.number}
              className="group relative py-10 md:py-14 md:px-10 first:pl-0 border-b border-[#101C2C]/15 md:odd:border-r md:odd:pr-12 md:even:pl-12"
            >

              <div className="flex items-center justify-between">

                <span className="text-[#A88958] text-sm tracking-widest">
                  {item.number}
                </span>

                <span className="text-[#101C2C]/40 text-[10px] uppercase tracking-[0.2em]">
                  {item.tag}
                </span>

              </div>

              <div className="flex items-start justify-between gap-5 mt-10">

                <h3 className="font-serif text-3xl md:text-4xl text-[#101C2C] leading-tight max-w-sm group-hover:text-[#A88958] transition-colors duration-300">
                  {item.title}
                </h3>

                <span className="shrink-0 w-11 h-11 rounded-full border border-[#B99A68]/50 flex items-center justify-center group-hover:bg-[#B99A68] transition-colors duration-300">

                  <ArrowUpRight
                    size={19}
                    className="text-[#101C2C] group-hover:text-white transition-colors"
                  />

                </span>

              </div>

              <p className="text-[#101C2C]/55 text-sm leading-8 mt-6 max-w-md">
                {item.description}
              </p>

              <div className="w-0 group-hover:w-full h-px bg-[#B99A68] mt-8 transition-all duration-500" />

            </article>
          ))}

        </div>

      </div>
    </section>
  );
}
