
import { achievements } from "@/data/portfolio";

export default function Achievements() {
  return (
    <section className="relative bg-[#F3F0E9] pt-12 px-6 lg:px-10 overflow-hidden">

      <div className="max-w-7xl mx-auto">

        {/* Section Intro */}
        <div className="flex items-center gap-4 mb-16">

          <span className="w-10 h-px bg-[#B99A68]" />

          <p className="text-[#947345] text-[10px] md:text-xs font-semibold uppercase tracking-[0.3em]">
            A Track Record of Results
          </p>

        </div>

        {/* Heading */}
        <div className="grid lg:grid-cols-2 gap-8 mb-20 items-end">

          <h2 className="font-serif text-4xl md:text-5xl xl:text-6xl text-[#101C2C] leading-[1.1]">
            Experience.
            <br />
            <span className="italic text-[#A88958]">
              Proven Results.
            </span>
          </h2>

          <p className="text-[#101C2C]/60 leading-8 max-w-md lg:ml-auto">
            A professional journey defined by business leadership,
            industry recognition, and measurable achievements
            across real estate and business advisory.
          </p>

        </div>

        {/* Achievement Cards */}
        <div className="grid md:grid-cols-3 border-t border-[#101C2C]/15">

          {achievements.map((item, index) => (
            <div
              key={item.label}
              className="group relative py-10 md:py-12 md:px-8 first:pl-0 border-b md:border-b-0 md:border-r last:border-r-0 border-[#101C2C]/15"
            >

              {/* Number */}
              <span className="text-[#B99A68] text-xs tracking-[0.2em]">
                0{index + 1}
              </span>

              <h3 className="font-serif text-5xl md:text-6xl xl:text-7xl text-[#101C2C] mt-8 tracking-tight group-hover:text-[#A88958] transition-colors duration-300">
                {item.value}
              </h3>

              <div className="w-10 h-px bg-[#B99A68] mt-8 mb-6" />

              <h4 className="text-[#101C2C] font-semibold text-base md:text-lg leading-7 max-w-[260px]">
                {item.label}
              </h4>

              <p className="text-[#101C2C]/50 text-sm leading-7 mt-4 max-w-[280px]">
                {item.description}
              </p>

            </div>
          ))}

        </div>

        {/* Bottom Note */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mt-12 pt-8 ">

          <p className="text-[#101C2C]/40 text-[10px] uppercase tracking-[0.2em]">
            Professional Excellence & Recognition
          </p>

          <span className="text-[#A88958] font-serif italic text-lg">
            Built on Experience.
          </span>

        </div>

      </div>

    </section>
  );
}
