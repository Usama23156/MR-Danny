
import { affiliations } from "@/data/portfolio";
import SectionHeading from "@/components/ui/SectionHeading";

export default function Affiliations() {
  return (
    <section className="bg-[#17283B] py-28 px-6 lg:px-10">
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          eyebrow="Professional Memberships"
          title="Professional Organizations & Affiliations."
          description="Professional memberships and organizations listed in Danny's professional CV."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {affiliations.map((name, index) => (
            <div
              key={name}
              className="flex items-center gap-4 border-b border-white/10 py-5"
            >
              <span className="text-[#C5A46D] text-xs">
                {String(index + 1).padStart(2, "0")}
              </span>

              <p className="text-white/70 text-sm leading-6">
                {name}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}