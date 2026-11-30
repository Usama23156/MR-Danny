
import SectionHeading from "@/components/ui/SectionHeading";

export default function About() {
  return (
    <section id="about" className="bg-[#17283B] py-28 px-6 lg:px-10">
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          eyebrow="About Danny"
          title="A Career Built on Experience and Opportunity."
          description="A multidisciplinary professional journey combining engineering, finance, real estate, and international business advisory."
        />

        <div className="grid md:grid-cols-2 gap-12 lg:gap-24">
          <div>
            <p className="text-white/65 leading-9 text-lg">
              Danny Qubain is an experienced international business advisor
              and deal maker, with a professional background spanning civil
              engineering, real estate, private lending, and mergers and
              acquisitions.
            </p>

            <p className="text-white/65 leading-9 mt-6">
              With an academic foundation in civil engineering and
              construction management, complemented by studies in
              managerial finance, he brings a broad perspective to
              business development and complex transactions.
            </p>
          </div>

          <div className="border-l border-[#C5A46D]/40 pl-8 space-y-8">
            <div>
              <span className="text-[#C5A46D] text-xs tracking-widest uppercase">
                Professional Focus
              </span>
              <p className="text-white text-xl mt-3">
                International Business & Strategic Advisory
              </p>
            </div>

            <div>
              <span className="text-[#C5A46D] text-xs tracking-widest uppercase">
                Core Background
              </span>
              <p className="text-white text-xl mt-3">
                Engineering, Finance & Real Estate
              </p>
            </div>

            <div>
              <span className="text-[#C5A46D] text-xs tracking-widest uppercase">
                Location
              </span>
              <p className="text-white text-xl mt-3">
                Miami, Florida, USA
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}