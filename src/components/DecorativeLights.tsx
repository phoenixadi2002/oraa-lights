import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import ProductModal from "@/components/ProductModal";
import decorative1Img from "@/assets/decorative1.webp";
import decorative2Img from "@/assets/decorative2.webp";
import decorative3Img from "@/assets/decorative3.webp";
import decorative4Img from "@/assets/decorative4.jpg";
import decorative5Img from "@/assets/decorative5.webp";

const products = [
  {
    title: "Wall Lights",
    description: "Elegant wall-mounted fixtures that add sophistication and ambient lighting to any interior space",
    image: decorative1Img,
  },
  {
    title: "Pendant Lights",
    description: "Stylish hanging fixtures perfect for creating focal points and providing task lighting",
    image: decorative2Img,
  },
  {
    title: "Chandeliers",
    description: "Luxurious statement pieces that combine crystal and metal for dramatic lighting effects",
    image: decorative3Img,
  },
];

// Extended product list for modal
const allProducts = [
  ...products,
  {
    title: "Table Lamps",
    description: "Elegant desk and table illumination for functional and decorative purposes",
    image: decorative4Img,
  },
  {
    title: "Floor Lamps",
    description: "Statement lighting pieces that provide ambient and task lighting",
    image: decorative5Img,
  },
  {
    title: "Crystal Lights",
    description: "Premium crystal fixtures that create stunning light reflections",
    image: decorative1Img,
  },
];

const DecorativeLights = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <section id="decorative" className="py-24 bg-background">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="text-gradient">Decorative</span> Lights
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Transform your spaces with our exquisite decorative lighting collection. 
            From elegant wall lights to luxurious chandeliers, each piece is crafted 
            to enhance the beauty and ambiance of your interior.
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
          title="Decorative Lights"
          products={allProducts}
        />
      </div>
    </section>
  );
};

export default DecorativeLights;
