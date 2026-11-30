
import { achievements } from "@/data/portfolio";

export default function Achievements() {
  return (
    <section className="bg-[#101C2C] py-20 px-6 lg:px-10 border-y border-white/10">
      <div className="max-w-7xl mx-auto grid sm:grid-cols-3 gap-12">
        {achievements.map((item, index) => (
          <div
            key={item.label}
            className="text-center sm:text-left"
          >
            <p className="text-5xl md:text-6xl text-[#C5A46D] font-semibold">
              {item.value}
            </p>

            <p className="text-white/50 text-sm mt-4 leading-6 max-w-55 mx-auto sm:mx-0">
              {item.label}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}