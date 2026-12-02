
import { experience } from "@/data/portfolio";
import SectionHeading from "@/components/ui/SectionHeading";
import { ArrowUpRight } from "lucide-react";

export default function Experience() {
  return (
    <section
      id="experience"
      className="bg-[#101C2C] px-6 py-24 text-[#F3F0E9] md:px-12 lg:px-20"
    >
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Professional Journey"
          title="A Career Built on Experience"
          description="A professional journey spanning engineering, real estate, finance, and business advisory."
        />

        <div className="relative mx-auto mt-16 max-w-4xl">
          {/* Timeline line */}
          <div className="absolute bottom-0 left-[7px] top-2 w-px bg-[#B99A68]/40 md:left-[155px]" />

          <div className="space-y-10">
            {experience.map((item, index) => (
              <div
                key={`${item.company}-${item.period}`}
                className="relative grid gap-4 pl-9 md:grid-cols-[120px_1fr] md:gap-12 md:pl-0"
              >
                {/* Timeline dot */}
                <span className="absolute left-0 top-2 h-4 w-4 rounded-full border-2 border-[#B99A68] bg-[#101C2C] md:left-[149px]" />

                {/* Date */}
                <div className="pt-1">
                  <span className="text-sm font-medium tracking-wide text-[#B99A68]">
                    {item.period}
                  </span>
                </div>

                {/* Experience content */}
                <div className="border-b border-white/10 pb-8">
                  <h3 className="font-serif text-2xl text-[#F3F0E9]">
                    {item.position}
                  </h3>

                  <p className="mt-2 text-sm font-medium tracking-wide text-[#B99A68]">
                    {item.company}
                  </p>

                  <p className="mt-4 max-w-2xl text-sm leading-7 text-white/60">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-16 text-center">
          <a
            href="#contact"
            className="inline-flex items-center gap-3 border-b border-[#B99A68] pb-2 text-sm tracking-wide text-[#B99A68] transition hover:text-white"
          >
            Discuss a Business Opportunity
            <ArrowUpRight size={16} />
          </a>
        </div>
      </div>
    </section>
  );
}
