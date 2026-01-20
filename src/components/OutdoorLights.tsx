import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import ProductModal from "@/components/ProductModal";
import wallLightsImg from "@/assets/wall-lights.jpg";
import gateLightsImg from "@/assets/gate-lights.jpg";
import facadeLightsImg from "@/assets/facade-lights.jpg";
import outdoor1Img from "@/assets/outdoor1.webp";
import outdoor2Img from "@/assets/outdoor2.webp";

const products = [
  {
    title: "Outdoor Decorative",
    description: "Beautifully crafte outdoor decorative light as per your choice to set up ambience & lift up your mood",
    image: wallLightsImg,
  },
  {
    title: "Landscape Lights",
    description: "Hold on your breathe to enjoy the scenic beauty with our stunning landscape lights",
    image: gateLightsImg,
  },
  {
    title: "Facade Lights",
    description: "Dramatic architectural illumination systems for building exteriors with dynamic color options",
    image: facadeLightsImg,
  },
];

// Extended product list for modal
const allProducts = [
  ...products,
  {
    title: "Garden Lights",
    description: "Elegant lighting solutions for gardens and pathways",
    image: outdoor1Img,
  },
  {
    title: "Security Lights",
    description: "Bright, motion-activated lights for safety and security",
    image: outdoor2Img,
  },
  {
    title: "Pool Lights",
    description: "Waterproof lighting for pools and water features",
    image: gateLightsImg,
  },
];

const OutdoorLights = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <section id="outdoor" className="py-24 bg-card">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="text-gradient">Outdoor</span> Lights
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Transform your exterior spaces with our premium outdoor lighting solutions. 
            Designed to withstand the elements while providing stunning illumination for buildings, 
            gates, and architectural features.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {products.map((product, index) => (
            <Card
              key={index}
              className="overflow-hidden bg-muted border-border card-hover cursor-pointer"
              style={{ animationDelay: `${index * 0.2}s` }}
              onClick={() => setIsModalOpen(true)}
            >
              <div className="relative h-64 overflow-hidden">
                <img
                  src={product.image}
                  alt={product.title}
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-card/90 to-transparent" />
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
          title="Outdoor Lights"
          products={allProducts}
        />
      </div>
    </section>
  );
};

export default OutdoorLights;
