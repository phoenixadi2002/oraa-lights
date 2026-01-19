import { ArrowDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroImage from "@/assets/hero-main.jpg";

const Hero = () => {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroImage}
          alt="Premium Lighting Solutions"
          className="w-full h-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background via-background/50 to-background" />
      </div>

      {/* Radial Gradient Overlay */}
      <div className="absolute inset-0 z-0" style={{ background: "var(--gradient-radial)" }} />

      {/* Content */}
      <div className="container mx-auto px-6 relative z-10 text-center">
        <h1 className="text-5xl md:text-7xl font-bold mb-6 animate-fade-in">
          <span className="text-gradient glow"><b>ORAA</b></span>
          <br />
          <span className="text-foreground">Lighting Solutions</span>
        </h1>
        <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-3xl mx-auto animate-fade-in" style={{ animationDelay: "0.2s" }}>
          Illuminating spaces with premium, customized lighting solutions for residential, commercial, and hospitality projects
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-fade-in" style={{ animationDelay: "0.4s" }}>
          <Button
            size="lg"
            onClick={() => scrollToSection("architectural")}
            className="bg-primary text-primary-foreground hover:bg-primary/90 text-lg px-8"
          >
            Explore Our Solutions
          </Button>
          <Button
            size="lg"
            variant="outline"
            onClick={() => scrollToSection("contact")}
            className="border-primary text-primary hover:bg-primary hover:text-primary-foreground text-lg px-8"
          >
            Get in Touch
          </Button>
        </div>
        <div className="mt-16 animate-glow">
          <ArrowDown className="mx-auto text-primary cursor-pointer" size={32} onClick={() => scrollToSection("about")} />
        </div>
      </div>
    </section>
  );
};

export default Hero;
