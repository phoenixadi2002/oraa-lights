import { Card, CardContent } from "@/components/ui/card";
import wallLightsImg from "@/assets/wall-lights.jpg";
import gateLightsImg from "@/assets/gate-lights.jpg";
import facadeLightsImg from "@/assets/facade-lights.jpg";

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

const OutdoorLights = () => {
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

        <div className="grid md:grid-cols-3 gap-8">
          {products.map((product, index) => (
            <Card
              key={index}
              className="overflow-hidden bg-muted border-border card-hover"
              style={{ animationDelay: `${index * 0.2}s` }}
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

 
      </div>
    </section>
  );
};

export default OutdoorLights;
