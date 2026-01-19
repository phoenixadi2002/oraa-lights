import { Lightbulb, Users, Award } from "lucide-react";

const About = () => {
  return (
    <section id="about" className="py-24 bg-card">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            About <span className="text-gradient"><b>ORAA</b> Enterprises</span>
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Light means "positivity". It is an integral part of our life. It not only helps us to view an object or our surroundings, 
            it is also a major source of energy. Building, Monuments, houses, parks etc. are efficiently designed and majestically executed. 
            Moreover, a well designed and executed lighting solution makes the structure appear even more beautiful.
          </p>
          <p className="text-lg text-muted-foreground leading-relaxed mt-4">
            <b>ORAA</b> Enterprises was started with a vision to provide quality Lighting Solutions for Residential, Commercial & hospitality projects. 
            We strive for satisfaction to our valued customers.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mt-16">
          <div className="text-center p-8 bg-muted rounded-lg card-hover">
            <div className="inline-block p-4 bg-primary/10 rounded-full mb-4">
              <Lightbulb className="text-primary" size={40} />
            </div>
            <h3 className="text-xl font-bold mb-3">Customized Solutions</h3>
            <p className="text-muted-foreground">
              Every project is unique. We provide tailored lighting solutions with a bouquet of different lighting products.
            </p>
          </div>

          <div className="text-center p-8 bg-muted rounded-lg card-hover">
            <div className="inline-block p-4 bg-primary/10 rounded-full mb-4">
              <Users className="text-primary" size={40} />
            </div>
            <h3 className="text-xl font-bold mb-3">Expert Team</h3>
            <p className="text-muted-foreground">
              Our team of trained technicians specializes in installation of lighting fixtures across the Indian subcontinent.
            </p>
          </div>

          <div className="text-center p-8 bg-muted rounded-lg card-hover">
            <div className="inline-block p-4 bg-primary/10 rounded-full mb-4">
              <Award className="text-primary" size={40} />
            </div>
            <h3 className="text-xl font-bold mb-3">Quality Assurance</h3>
            <p className="text-muted-foreground">
              We equip ourselves with the latest technologies to meet customer's expectations with premium quality products.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
