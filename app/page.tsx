
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Achievements from "@/components/sections/Achievements";
import Expertise from "@/components/sections/Expertise";
import Experience from "@/components/sections/Experience";
import Education from "@/components/sections/Education";
import Affiliations from "@/components/sections/Affiliations";
import Contact from "@/components/sections/Contact";
import Companies from "@/components/sections/Companies"

export default function Home() {
  return (
    <main className="min-h-screen bg-[#101C2C]">
      <Navbar />

      <Hero />
      <Achievements />
      <About />
      <Companies />
      <Expertise />
      <Experience />
      <Education />
      <Affiliations />
      <Contact />

      <Footer />
    </main>
  );
}