
import { education, certifications } from "@/data/portfolio";
import SectionHeading from "@/components/ui/SectionHeading";
import { GraduationCap, Award } from "lucide-react";

export default function Education() {
  return (
    <section
      id="education"
      className="bg-[#F3F0E9] px-6 py-24 text-[#101C2C] md:px-12 lg:px-20"
    >
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Education & Credentials"
          title="The Foundation Behind the Experience"
          description="An academic background in civil engineering, complemented by professional credentials in business and finance."
        />

        <div className="mt-16 grid gap-12 lg:grid-cols-2">
          {/* Education */}
          <div>
            <div className="mb-8 flex items-center gap-3">
              <GraduationCap className="text-[#B99A68]" size={25} />
              <h3 className="font-serif text-2xl">Academic Background</h3>
            </div>

            <div className="space-y-5">
              {education.map((item) => (
                <div
                  key={item.degree}
                  className="border-l-2 border-[#B99A68] bg-white/70 p-6"
                >
                  <span className="text-sm text-[#A48656]">
                    {item.year}
                  </span>

                  <h4 className="mt-2 font-serif text-xl">
                    {item.degree}
                  </h4>

                  <p className="mt-2 text-sm font-medium text-[#101C2C]/70">
                    {item.institution}
                  </p>

                  <p className="mt-3 text-sm leading-6 text-[#101C2C]/60">
                    {item.details}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Certifications */}
          <div>
            <div className="mb-8 flex items-center gap-3">
              <Award className="text-[#B99A68]" size={25} />
              <h3 className="font-serif text-2xl">
                Professional Credentials
              </h3>
            </div>

            <div className="space-y-4">
              {certifications.map((item) => (
                <div
                  key={item}
                  className="flex items-start gap-4 border border-[#101C2C]/10 p-6 transition hover:border-[#B99A68]"
                >
                  <Award
                    size={20}
                    className="mt-1 shrink-0 text-[#B99A68]"
                  />
                  <p className="text-base leading-7">{item}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
