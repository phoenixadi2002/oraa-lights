import trackLightsImg from "@/assets/track-lights.jpg";

const DMXLighting = () => {
  return (
    <section id="dmx-lighting" className="py-24 bg-card">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              <span className="text-gradient">DMX</span> Lighting
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div className="order-2 md:order-1">
              <div className="relative h-80 md:h-96 rounded-lg overflow-hidden">
                <img
                  src={trackLightsImg}
                  alt="DMX Lighting System"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-card/50 to-transparent" />
              </div>
            </div>

            <div className="order-1 md:order-2">
              <p className="text-lg text-muted-foreground leading-relaxed">
                DMX (Digital Multiplex) lighting systems provide advanced control and programming 
                capabilities for dynamic lighting displays. Our DMX solutions enable precise color 
                control, dimming, and sequencing, making them ideal for architectural lighting, 
                stage productions, and commercial installations that require sophisticated lighting 
                effects and automation.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed mt-4">
                With DMX technology, you can create stunning visual experiences, synchronize lighting 
                with music or events, and achieve seamless color transitions across multiple fixtures. 
                Perfect for hotels, restaurants, retail spaces, and entertainment venues seeking 
                cutting-edge lighting solutions.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DMXLighting;
