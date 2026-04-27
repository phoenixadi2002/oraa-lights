import { Instagram } from "lucide-react";
import { Button } from "@/components/ui/button";
import customizationImg from "@/assets/customization_capability.jpg";
import customize1 from "@/assets/customize1.jpeg";
import customize2 from "@/assets/customize2.jpeg";
import customize3 from "@/assets/customize3.jpeg";
import customize4 from "@/assets/customize4.jpeg";
import customize5 from "@/assets/customize5.jpeg";
import customize6 from "@/assets/customize6.jpeg";
import customize7 from "@/assets/customize7.jpeg";
import customize8 from "@/assets/customize8.jpeg";

const Customization = () => {
  // Placeholder grid items for customization showcase
  const galleryItems = Array(8).fill(null);
  const galleryImages = [
    customizationImg,
    customize2,
    customize3,
    customize4,
    customize5,
    customize6,
    customize7,
    customize8,
  ];

  return (
    <section id="customization" className="py-24 bg-background">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="text-gradient">Customization</span> Capabilities
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto mb-6">
            Any premise, when required to look attractive and appealing,
            decorative lights play the vital role. Whether it be a wall light,
            pendant light, table lamp, floor lamp, or a chandelier (metal or
            crystal), the elegance and beauty of the fixture speaks the story.
          </p>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Our manufacturing unit is well equipped with the latest machinery
            which is capable of giving unmatched shape & finish to customized
            decorative lights and eventually become a part of those stories.
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
          {galleryImages.map((image, index) => (
            <div
              key={index}
              className="aspect-square bg-muted rounded-lg overflow-hidden card-hover"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-primary/10 to-secondary/10">
                <img
                  src={image}
                  alt={`Custom Design ${index + 1}`}
                  className="object-cover w-full h-full"
                />
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center">
          <p className="text-lg text-muted-foreground mb-6">
            Visit our Instagram page to witness the range of customized lights
            made for various projects
          </p>
          <Button
            size="lg"
            className="bg-primary text-primary-foreground hover:bg-primary/90"
            onClick={() =>
              window.open("https://www.instagram.com/oraa_lighting", "_blank")
            }
          >
            <Instagram className="mr-2" size={20} />
            @oraa_lighting
          </Button>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-4 gap-6 mt-16">
          <div className="text-center p-6 bg-card rounded-lg">
            <h4 className="font-bold text-lg mb-2">Wall Lights</h4>
            <p className="text-sm text-muted-foreground">
              Custom designs to match your decor
            </p>
          </div>
          <div className="text-center p-6 bg-card rounded-lg">
            <h4 className="font-bold text-lg mb-2">Pendants</h4>
            <p className="text-sm text-muted-foreground">
              Unique hanging fixtures
            </p>
          </div>
          <div className="text-center p-6 bg-card rounded-lg">
            <h4 className="font-bold text-lg mb-2">Table Lamps</h4>
            <p className="text-sm text-muted-foreground">
              Elegant desk illumination
            </p>
          </div>
          <div className="text-center p-6 bg-card rounded-lg">
            <h4 className="font-bold text-lg mb-2">Floor Lamps</h4>
            <p className="text-sm text-muted-foreground">
              Statement lighting pieces
            </p>
          </div>
        </div>

        <div className="mt-12 p-8 bg-muted rounded-lg">
          <h3 className="text-xl font-bold mb-4 text-center">
            Materials & Finishes
          </h3>
          <p className="text-center text-muted-foreground">
            Different kinds of materials including{" "}
            <strong className="text-foreground">metal, fabric, wood</strong> and
            more. Being a quality-centric company, we assure our customers that
            these decorative lights are up to the mark in terms of quality and
            durability.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Customization;
