
import { GraduationCap } from "lucide-react";
import { education } from "@/data/portfolio";
import SectionHeading from "@/components/ui/SectionHeading";

export default function Education() {
  return (
    <section id="education" className="bg-[#101C2C] py-28 px-6 lg:px-10">
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          eyebrow="Academic Background"
          title="A Strong Foundation in Engineering and Finance."
        />

        <div className="grid md:grid-cols-2 gap-6">
          {education.map((item) => (
            <div
              key={item.degree}
              className="border border-white/10 p-8 md:p-10 hover:border-[#C5A46D]/50 transition-colors"
            >
              <GraduationCap
                size={30}
                className="text-[#C5A46D]"
              />

              <span className="text-[#C5A46D] text-sm mt-8 block">
                {item.year}
              </span>

              <h3 className="text-2xl text-white mt-3">
                {item.degree}
              </h3>

              <p className="text-white/65 mt-4">
                {item.institution}
              </p>

              <p className="text-white/40 text-sm mt-4 leading-7">
                {item.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}