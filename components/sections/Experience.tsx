
import { experience } from "@/data/portfolio";
import SectionHeading from "@/components/ui/SectionHeading";

export default function Experience() {
  return (
    <section id="experience" className="bg-[#17283B] py-28 px-6 lg:px-10">
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          eyebrow="Professional Journey"
          title="Decades of Building and Leading."
          description="A professional journey across business advisory, real estate, finance, and engineering."
        />

        <div className="max-w-4xl">
          {experience.map((item, index) => (
            <div
              key={item.company}
              className="relative pl-9 md:pl-12 pb-12 last:pb-0 border-l border-[#C5A46D]/30"
            >
              <span className="absolute -left-1.25 top-1 w-2.25 h-2.25 rounded-full bg-[#C5A46D] ring-4 ring-[#17283B]" />

              <span className="text-[#C5A46D] text-xs tracking-widest uppercase">
                {item.period}
              </span>

              <h3 className="text-2xl text-white mt-3 font-medium">
                {item.company}
              </h3>

              <p className="text-white/70 mt-2 font-medium">
                {item.position}
              </p>

              <p className="text-white/45 mt-4 leading-7 max-w-2xl">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}