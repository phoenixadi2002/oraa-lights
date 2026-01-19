import { useState } from "react";
import { Mail, Phone, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";

const Contact = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      setLoading(true);
      const res = await fetch(
        "https://formsubmit.co/ajax/adityastark22@gmail.com",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            name: formData.name,
            email: formData.email,
            phone: formData.phone,
            message: formData.message,
            _subject: "New Contact Form Submission - <b>ORAA</b> Enterprises",
            _captcha: "false",
          }),
        }
      );

      if (res.ok) {
        setLoading(false);

        toast({
          title: "Message Sent!",
          description: "We'll get back to you as soon as possible.",
        });
        setFormData({ name: "", email: "", phone: "", message: "" });
      } else {
        setLoading(false);

        throw new Error("FormSubmit failed");
      }
    } catch (error) {
      setLoading(false);

      toast({
        title: "Error",
        description: "Something went wrong. Please try again later.",
        variant: "destructive",
      });
    }
  };

  const clients = [
    "JAYPEE",
    "SPACE MATRIX",
    "ISKCON",
    "KAJARIA",
    "SIR GANGA RAM CITY HOSPITAL",
    "FC",
    "CHAAYOS",
    "WECA",
  ];

  return (
    <section id="contact" className="py-24 bg-card">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="text-gradient">Contact</span> Us
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Get in touch with us to discuss your lighting needs. Our team is
            ready to transform your space with premium lighting solutions.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 mb-16">
          {/* Contact Form */}
          <div className="bg-background p-8 rounded-lg shadow-lg">
            <h3 className="text-2xl font-bold mb-6">Send us a Message</h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <input type="text" name="_honey" style={{ display: "none" }} />
              <div>
                <Input
                  placeholder="Your Name"
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  required
                  className="bg-muted border-border"
                />
              </div>
              <div>
                <Input
                  type="email"
                  placeholder="Email Address"
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                  required
                  className="bg-muted border-border"
                />
              </div>
              <div>
                <Input
                  type="tel"
                  placeholder="Phone Number"
                  value={formData.phone}
                  onChange={(e) =>
                    setFormData({ ...formData, phone: e.target.value })
                  }
                  required
                  className="bg-muted border-border"
                />
              </div>
              <div>
                <Textarea
                  placeholder="Your Message"
                  value={formData.message}
                  onChange={(e) =>
                    setFormData({ ...formData, message: e.target.value })
                  }
                  required
                  rows={5}
                  className="bg-muted border-border"
                />
              </div>
              <Button
                type="submit"
                className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
                disabled={loading}
              >
                {loading ? "Sending..." : "Send Message"}
              </Button>
            </form>
          </div>

          {/* Contact Info */}
          <div>
            <div className="bg-background p-8 rounded-lg shadow-lg mb-6">
              <h3 className="text-2xl font-bold mb-6">Get in Touch</h3>
              <div className="space-y-4">
                <div className="flex items-start">
                  <Mail className="text-primary mr-4 mt-1" size={24} />
                  <div>
                    <p className="font-semibold">Email</p>
                    <p className="text-muted-foreground">
                      info@oraalighting.com
                    </p>
                  </div>
                </div>
                <div className="flex items-start">
                  <Phone className="text-primary mr-4 mt-1" size={24} />
                  <div>
                    <p className="font-semibold">Phone</p>
                    <p className="text-muted-foreground">+91 9811302846</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <MapPin className="text-primary mr-4 mt-1" size={24} />
                  <div>
                    <p className="font-semibold">Address</p>
                    <p className="text-muted-foreground">
                      <b>ORAA</b> Enterprises,WZ-11A, First Floor, Keshopur Village,
                      Vikaspuri, New Delhi 110018
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-background p-8 rounded-lg shadow-lg">
              <h3 className="text-xl font-bold mb-6">Our Clients</h3>
              <div className="grid grid-cols-2 gap-4">
                {clients.map((client, index) => (
                  <div
                    key={index}
                    className="bg-muted p-4 rounded text-center text-sm font-semibold text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {client}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="text-center text-muted-foreground">
          <p>
            At <b>ORAA</b> Enterprises, we have always strived for customer
            satisfaction via our quality products and prompt services.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Contact;
