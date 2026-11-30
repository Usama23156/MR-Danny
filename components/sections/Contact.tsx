import { ArrowUpRight, MapPin } from "lucide-react";
import { personalInfo } from "@/data/portfolio";
import SectionHeading from "@/components/ui/SectionHeading";

export default function Contact() {
  return (
    <section id="contact" className="bg-[#101C2C] py-28 px-6 lg:px-10">
      <div className="max-w-7xl mx-auto">
        <div className="bg-[#17283B] border border-white/10 p-8 md:p-16 relative overflow-hidden">
          <div className="absolute -right-20 -top-20 w-72 h-72 rounded-full bg-[#C5A46D]/10 blur-[100px]" />

          <div className="relative z-10 max-w-3xl">
            <SectionHeading
              eyebrow="Get in Touch"
              title="Let's Start a Conversation."
              description="For business inquiries, strategic discussions, and professional connections, connect with Danny."
            />

            <div className="flex flex-wrap gap-4">
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 bg-[#C5A46D] text-[#101C2C] px-7 py-4 text-xs uppercase tracking-widest font-semibold hover:bg-[#D5B987] transition-colors"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="21"
                  height="21"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M19 0h-14c-2.76 0-5 2.24-5 5v14c0 2.76 2.24 5 5 5h14c2.76 0 5-2.24 5-5v-14c0-2.76-2.24-5-5-5zM8 19H5V9h3v10zM6.5 7.73a1.75 1.75 0 1 1 0-3.5 1.75 1.75 0 0 1 0 3.5zM20 19h-3v-5c0-1.2-.02-2.75-1.68-2.75-1.68 0-1.94 1.3-1.94 2.66V19h-3V9h2.88v1.37h.04c.4-.76 1.38-1.56 2.84-1.56 3.04 0 3.6 2 3.6 4.6V19z" />
                </svg>
                Connect on LinkedIn
                <ArrowUpRight size={16} />
              </a>
            </div>

            <div className="flex items-center gap-3 mt-10 text-white/45 text-sm">
              <MapPin size={17} className="text-[#C5A46D]" />
              {personalInfo.location}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
