import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import ArchitecturalLights from "@/components/ArchitecturalLights";
import OutdoorLights from "@/components/OutdoorLights";
import DecorativeLights from "@/components/DecorativeLights";
import DMXLighting from "@/components/DMXLighting";
import Customization from "@/components/Customization";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      <About />
      <ArchitecturalLights />
      <OutdoorLights />
      <DecorativeLights />
      <DMXLighting />
      <Customization />
      <Contact />
      <Footer />
    </div>
  );
};

export default Index;
