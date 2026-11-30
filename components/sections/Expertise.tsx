
import { ArrowUpRight } from "lucide-react";
import { expertise } from "@/data/portfolio";
import SectionHeading from "@/components/ui/SectionHeading";

export default function Expertise() {
  return (
    <section id="expertise" className="bg-[#101C2C] py-28 px-6 lg:px-10">
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          eyebrow="Areas of Expertise"
          title="Knowledge Across Multiple Industries."
          description="Bringing together experience across business transactions, financial solutions, and international markets."
        />

        <div className="grid sm:grid-cols-2 gap-5">
          {expertise.map((item) => (
            <div
              key={item.number}
              className="group border border-white/10 p-8 md:p-10 hover:border-[#C5A46D]/60 hover:bg-[#17283B] transition-all duration-300"
            >
              <div className="flex justify-between items-start">
                <span className="text-[#C5A46D] text-sm tracking-widest">
                  {item.number}
                </span>

                <ArrowUpRight
                  size={20}
                  className="text-white/30 group-hover:text-[#C5A46D] transition-colors"
                />
              </div>

              <h3 className="text-2xl text-white font-medium mt-10">
                {item.title}
              </h3>

              <p className="text-white/50 leading-7 mt-4 max-w-md">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}