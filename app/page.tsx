import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Pillars from "@/components/Pillars";
import Platform from "@/components/Platform";
import Services from "@/components/Services";
import Company from "@/components/Company";
import Members from "@/components/Members";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main>
      <Nav />
      <Hero />
      <Pillars />
      <Platform />
      <Services />
      <Company />
      <Members />
      <Contact />
      <Footer />
    </main>
  );
}
