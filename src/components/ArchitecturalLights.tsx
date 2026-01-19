import { Card, CardContent } from "@/components/ui/card";
import downlightsImg from "@/assets/downlights.jpg";
import trackLightsImg from "@/assets/track-lights.jpg";
import magneticLightsImg from "@/assets/magnetic-lights.jpg";

const products = [
  {
    title: "Downlights",
    description: "Recessed ceiling fixtures providing ambient and focused lighting with modern, minimalist aesthetics",
    image: downlightsImg,
  },
  {
    title: "Track Lights",
    description: "Adjustable spotlights on ceiling tracks, perfect for accent lighting and directional illumination",
    image: trackLightsImg,
  },
  {
    title: "Magnetic Track Lights",
    description: "Innovative magnetic mounting system with sleek modern fixtures for flexible lighting configurations",
    image: magneticLightsImg,
  },
];

const ArchitecturalLights = () => {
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

        <div className="grid md:grid-cols-3 gap-8">
          {products.map((product, index) => (
            <Card
              key={index}
              className="overflow-hidden bg-card border-border card-hover"
              style={{ animationDelay: `${index * 0.2}s` }}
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


      </div>
    </section>
  );
};

export default ArchitecturalLights;
