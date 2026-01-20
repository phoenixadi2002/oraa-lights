import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import logo from "@/assets/ORAA_Logo-removebg-preview.png";

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-background/95 backdrop-blur-md shadow-lg"
          : "bg-transparent"
      }`}
    >
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="text-2xl font-bold">
            <span className="text-gradient glow">
              <img
                src={logo}
                alt="logo"
                className="h-12 w-12"
              ></img>{" "}
            </span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            <button
              onClick={() => scrollToSection("home")}
              className="text-foreground hover:text-primary transition-colors"
            >
              Home
            </button>
            <button
              onClick={() => scrollToSection("architectural")}
              className="text-foreground hover:text-primary transition-colors"
            >
              Architectural
            </button>
            <button
              onClick={() => scrollToSection("outdoor")}
              className="text-foreground hover:text-primary transition-colors"
            >
              Outdoor
            </button>
            <button
              onClick={() => scrollToSection("decorative")}
              className="text-foreground hover:text-primary transition-colors"
            >
              Decorative
            </button>
            <button
              onClick={() => scrollToSection("customization")}
              className="text-foreground hover:text-primary transition-colors"
            >
              Customization
            </button>
            <Button
              onClick={() => scrollToSection("contact")}
              className="bg-primary text-primary-foreground hover:bg-primary/90"
            >
              Contact Us
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-foreground"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden mt-4 pb-4 space-y-4 animate-fade-in">
            <button
              onClick={() => scrollToSection("home")}
              className="block w-full text-left text-foreground hover:text-primary transition-colors py-2"
            >
              Home
            </button>
            <button
              onClick={() => scrollToSection("architectural")}
              className="block w-full text-left text-foreground hover:text-primary transition-colors py-2"
            >
              Architectural
            </button>
            <button
              onClick={() => scrollToSection("outdoor")}
              className="block w-full text-left text-foreground hover:text-primary transition-colors py-2"
            >
              Outdoor
            </button>
            <button
              onClick={() => scrollToSection("decorative")}
              className="block w-full text-left text-foreground hover:text-primary transition-colors py-2"
            >
              Decorative
            </button>
            <button
              onClick={() => scrollToSection("customization")}
              className="block w-full text-left text-foreground hover:text-primary transition-colors py-2"
            >
              Customization
            </button>
            <Button
              onClick={() => scrollToSection("contact")}
              className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
            >
              Contact Us
            </Button>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
