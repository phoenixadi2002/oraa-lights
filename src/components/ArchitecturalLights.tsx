import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import ProductModal from "@/components/ProductModal";
import downlightsImg from "@/assets/downlights.jpg";
import magneticLightsImg from "@/assets/magnetic-track.jpg";
import stretchFabricImg from "@/assets/stretch-fabric.jpg";
import ledBattensImg from "@/assets/led-battens.jpg";
import spotLightsImg from "@/assets/spot-lights.jpg";

const products = [
  {
    title: "Downlights",
    description: "Recessed ceiling fixtures providing ambient and focused lighting with modern, minimalist aesthetics",
    image: downlightsImg,
  },
  {
    title: "Magnetic Track Lights",
    description: "Innovative magnetic mounting system with sleek modern fixtures for flexible lighting configurations",
    image: magneticLightsImg,
  },
  {
    title: "Stretch Fabric Light",
    description: "Architectural lighting solution using tensioned fabric for large-scale uniform illumination",
    image: stretchFabricImg,
  },
];

// Extended product list for modal
const allProducts = [
  ...products,
  {
    title: "LED Panels",
    description: "Energy-efficient flat panel lights for uniform illumination",
    image: stretchFabricImg,
  },
  {
    title: "LED Battens",
    description: "Linear lighting solutions for commercial and residential spaces",
    image: ledBattensImg,
  },
  {
    title: "Spot Lights",
    description: "Focused directional lighting for highlighting specific areas",
    image: spotLightsImg,
  },
];

const ArchitecturalLights = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <section id="architectural" className="py-24 bg-background">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="text-gradient">Architectural</span> Lights
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            With a bouquet of efficient light fixtures, emphasis is laid on understanding the project requirement 
            and simultaneously providing the perfect lighting solutions. The product range comprises of LED Panels, 
            Down lighters, Track Lights, LED Battens, Spot Lights etc. in different variants.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {products.map((product, index) => (
            <Card
              key={index}
              className="overflow-hidden bg-card border-border card-hover cursor-pointer"
              style={{ animationDelay: `${index * 0.2}s` }}
              onClick={() => setIsModalOpen(true)}
            >
              <div className="relative h-64 overflow-hidden">
                <img
                  src={product.image}
                  alt={product.title}
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/90 to-transparent" />
              </div>
              <CardContent className="p-6">
                <h3 className="text-2xl font-bold mb-3 text-gradient">{product.title}</h3>
                <p className="text-muted-foreground">{product.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center">
          <Button
            onClick={() => setIsModalOpen(true)}
            variant="outline"
            className="border-primary text-primary hover:bg-primary hover:text-primary-foreground"
          >
            View All Products
          </Button>
        </div>

        <ProductModal
          open={isModalOpen}
          onOpenChange={setIsModalOpen}
          title="Architectural Lights"
          products={allProducts}
        />
      </div>
    </section>
  );
};

export default ArchitecturalLights;
