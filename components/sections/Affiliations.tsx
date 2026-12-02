
import { affiliations } from "@/data/portfolio";
import SectionHeading from "@/components/ui/SectionHeading";
import { Award } from "lucide-react";

export default function Affiliations() {
  return (
    <section
      id="affiliations"
      className="bg-[#101C2C] px-6 py-24 text-[#F3F0E9] md:px-12 lg:px-20"
    >
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Professional Affiliations"
          title="Connected to Professional Excellence"
          description="Professional organizations and associations listed in Danny Qubain's career profile."
        />

        <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {affiliations.map((item, index) => (
            <div
              key={item}
              className="group flex min-h-[130px] items-start gap-4 border border-white/10 p-6 transition duration-300 hover:border-[#B99A68]/60 hover:bg-white/[0.03]"
            >
              <span className="mt-1 text-sm text-[#B99A68]">
                {String(index + 1).padStart(2, "0")}
              </span>

              <div>
                <Award
                  size={19}
                  className="mb-4 text-[#B99A68] transition-transform group-hover:scale-110"
                />

                <h3 className="text-sm font-medium leading-6 text-white/85">
                  {item}
                </h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
