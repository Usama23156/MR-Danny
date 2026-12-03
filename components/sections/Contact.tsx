
import Link from "next/link";
import {
  ArrowUpRight,
  Mail,
  MapPin,
  Phone,
  Printer,
  Globe,
} from "lucide-react";

const phoneNumbers = [
  {
    label: "USA Cell",
    number: "+1-772-370-6000",
    href: "tel:+17723706000",
  },
  {
    label: "Jordan Cell",
    number: "+962-796-555-333",
    href: "tel:+962796555333",
  },
  {
    label: "Dubai Cell",
    number: "+971-52-4128-333",
    href: "tel:+971524128333",
  },
];

const offices = [
  {
    city: "Miami",
    country: "USA",
    address: "11111 Biscayne Blvd., Miami, FL 33181",
  },
  {
    city: "Coral Springs",
    country: "USA",
    address: "1515 N University Dr., Suite 229, Coral Springs, FL 33071",
  },
  {
    city: "Treasure Coast",
    country: "USA",
    address: "1504 SE Village Green Dr., Port St. Lucie, FL 34952",
  },
  {
    city: "Amman",
    country: "Jordan",
    address: "151 Sharief Nasir Bin Jamil St., Suite 302, Amman, Jordan",
  },
  {
    city: "Dubai",
    country: "United Arab Emirates",
    address: "810 Detroit House, Motor City, Dubai, United Arab Emirates",
  },
];

export default function Contact() {
  return (
    <section
      id="contact"
      className="bg-white px-6 py-24 md:px-12 lg:px-20"
    >
      <div className="mx-auto max-w-7xl">

        {/* Section Heading */}
        <div className="max-w-2xl">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#A48656]">
            Get in Touch
          </span>

          <h2 className="mt-4 font-serif text-4xl leading-tight text-[#17283B] md:text-5xl">
            Let's Start a Conversation.
          </h2>

          <p className="mt-5 text-base leading-8 text-[#59616B] md:text-lg">
            Connect with Danny Qubain for business inquiries,
            strategic opportunities, and professional connections.
          </p>
        </div>

        {/* Direct Contact */}
        <div className="mt-16">
          <h3 className="mb-7 font-serif text-2xl text-[#17283B]">
            Direct Contact
          </h3>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">

            {phoneNumbers.map((phone) => (
              <a
                key={phone.label}
                href={phone.href}
                className="group flex items-center gap-4 border border-[#E5E7EB] bg-white p-6 transition hover:border-[#B99A68] hover:shadow-md"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center bg-[#F4F5F6] text-[#B99A68] transition group-hover:bg-[#17283B] group-hover:text-white">
                  <Phone size={20} />
                </div>

                <div className="min-w-0">
                  <p className="text-xs font-medium text-[#737B85]">
                    {phone.label}
                  </p>

                  <p className="mt-1 text-base font-semibold text-[#17283B]">
                    {phone.number}
                  </p>
                </div>
              </a>
            ))}

            {/* Email */}
            <a
              href="mailto:DQ@DannyQubain.com"
              className="group flex items-center gap-4 border border-[#E5E7EB] p-6 transition hover:border-[#B99A68] hover:shadow-md"
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center bg-[#F4F5F6] text-[#B99A68] transition group-hover:bg-[#17283B] group-hover:text-white">
                <Mail size={20} />
              </div>

              <div className="min-w-0">
                <p className="text-xs font-medium text-[#737B85]">
                  Email
                </p>

                <p className="mt-1 break-all text-base font-semibold text-[#17283B]">
                  DQ@DannyQubain.com
                </p>
              </div>
            </a>

            {/* eFax */}
            <div className="flex items-center gap-4 border border-[#E5E7EB] p-6">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center bg-[#F4F5F6] text-[#B99A68]">
                <Printer size={20} />
              </div>

              <div>
                <p className="text-xs font-medium text-[#737B85]">
                  eFax
                </p>

                <p className="mt-1 text-base font-semibold text-[#17283B]">
                  +1-772-380-4556
                </p>
              </div>
            </div>

          </div>
        </div>

        {/* Office Locations */}
        <div className="mt-20">
          <div className="mb-8 flex items-center gap-3">
            <MapPin className="text-[#B99A68]" size={22} />

            <h3 className="font-serif text-2xl text-[#17283B]">
              Office Locations
            </h3>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {offices.map((office) => (
              <a
                key={office.city}
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                  office.address
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="group border border-[#E5E7EB] p-6 transition hover:border-[#B99A68] hover:shadow-md"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#A48656]">
                    {office.country}
                  </span>

                  <ArrowUpRight
                    size={18}
                    className="text-[#B99A68] transition group-hover:-translate-y-1 group-hover:translate-x-1"
                  />
                </div>

                <h4 className="mt-4 font-serif text-xl font-semibold text-[#17283B]">
                  {office.city}
                </h4>

                <p className="mt-3 text-sm leading-7 text-[#59616B]">
                  {office.address}
                </p>

                <span className="mt-5 inline-flex items-center gap-2 text-xs font-semibold text-[#A48656]">
                  View on Map
                  <ArrowUpRight size={14} />
                </span>
              </a>
            ))}
          </div>
        </div>

        {/* LinkedIn CTA */}
        <div className="mt-20 flex flex-col justify-between gap-6 bg-[#F4F5F6] p-8 md:flex-row md:items-center md:p-10">
          <div>
            <h3 className="font-serif text-2xl text-[#17283B]">
              Connect with Danny
            </h3>

            <p className="mt-2 text-sm leading-7 text-[#59616B]">
              Follow Danny's professional journey and connect on LinkedIn.
            </p>
          </div>

          <Link
            href="https://www.linkedin.com/in/dannyqubain/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-fit items-center gap-3 bg-[#17283B] px-7 py-4 text-sm font-semibold text-white transition hover:bg-[#263D55]"
          >
            <Globe size={17} />
            LinkedIn Profile
            <ArrowUpRight size={17} />
          </Link>
        </div>

      </div>
    </section>
  );
}
