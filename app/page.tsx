import About from "@/components/sections/About";
import Contact from "@/components/sections/Contact";
import Donate from "@/components/sections/Donate";
import Gallery from "@/components/sections/Gallery";
import Hero from "@/components/sections/Hero";
import ImpactStats from "@/components/sections/ImpactStats";
import Programs from "@/components/sections/Programs";
import VolunteerForm from "@/components/sections/VolunteerForm";

export default function HomePage() {
  return (
    <main className="outline-none" id="main-content" tabIndex={-1}>
      <Hero />
      <About />
      <ImpactStats />
      <Programs />
      <Donate />
      <VolunteerForm />
      <Gallery />
      <Contact />
    </main>
  );
}
