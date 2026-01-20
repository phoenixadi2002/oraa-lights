import { Instagram, Mail, Phone } from "lucide-react";
import logo from "@/assets/ORAA_Logo-removebg-preview.png";

const Footer = () => {
  return (
    <footer className="bg-background border-t border-border py-12">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="text-2xl font-bold mb-4">
              <span className="text-gradient">
                {" "}
                <img
                  src={logo}
                  alt="logo"
                  className="h-12 w-12"
                ></img>{" "}
              </span>
            </h3>
            <p className="text-muted-foreground">
              Premium lighting solutions for residential, commercial, and
              hospitality projects across India.
            </p>
          </div>

          <div>
            <h4 className="font-bold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-muted-foreground">
              <li>
                <a
                  href="#home"
                  className="hover:text-primary transition-colors"
                >
                  Home
                </a>
              </li>
              <li>
                <a
                  href="#architectural"
                  className="hover:text-primary transition-colors"
                >
                  Architectural Lights
                </a>
              </li>
              <li>
                <a
                  href="#outdoor"
                  className="hover:text-primary transition-colors"
                >
                  Outdoor Lights
                </a>
              </li>
              <li>
                <a
                  href="#decorative"
                  className="hover:text-primary transition-colors"
                >
                  Decorative Lights
                </a>
              </li>
              <li>
                <a
                  href="#customization"
                  className="hover:text-primary transition-colors"
                >
                  Customization
                </a>
              </li>
              <li>
                <a
                  href="#contact"
                  className="hover:text-primary transition-colors"
                >
                  Contact Us
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-4">Connect With Us</h4>
            <div className="space-y-3">
              <a
                href="https://www.instagram.com/oraa_lighting"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center text-muted-foreground hover:text-primary transition-colors"
              >
                <Instagram size={20} className="mr-2" />
                @oraa_lighting
              </a>
              <a
                href="mailto:info@oraalights.com"
                className="flex items-center text-muted-foreground hover:text-primary transition-colors"
              >
                <Mail size={20} className="mr-2" />
                info@oraalights.com
              </a>
              <div className="flex items-center text-muted-foreground">
                <Phone size={20} className="mr-2" />
                +91 9811302846
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-border pt-8 text-center text-muted-foreground">
          <p>
            &copy; {new Date().getFullYear()} <b>ORAA</b> Enterprises. All rights
            reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
