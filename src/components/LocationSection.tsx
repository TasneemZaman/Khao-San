import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { MapPin, Clock, Phone, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";

const contactInfo = [
  {
    icon: MapPin,
    title: "Location",
    details: ["Road 11, House 42", "Banani, Dhaka 1213"],
  },
  {
    icon: Clock,
    title: "Hours",
    details: ["Mon-Fri: 12PM - 10PM", "Sat-Sun: 11AM - 11PM"],
  },
  {
    icon: Phone,
    title: "Phone",
    details: ["+880 1234 567 890", "+880 9876 543 210"],
  },
  {
    icon: Mail,
    title: "Email",
    details: ["hello@thethaiway.bd", "reservations@thethaiway.bd"],
  },
];

export function LocationSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="location" className="py-24 bg-primary text-primary-foreground relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-0 left-0 w-72 h-72 bg-secondary/20 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-secondary/10 rounded-full blur-3xl" />
      
      <div className="container mx-auto px-4 relative z-10">
        <div ref={ref} className="grid lg:grid-cols-2 gap-16">
          {/* Contact Info */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6 }}
            >
              <span className="inline-block font-body text-secondary text-sm uppercase tracking-[0.2em] mb-4">
                Visit Us
              </span>
              <h2 className="font-display text-4xl md:text-5xl font-bold text-primary-foreground mb-6">
                Find Your Way to{" "}
                <span className="text-secondary">The Thai Way</span>
              </h2>
              <p className="font-body text-primary-foreground/70 text-lg mb-10 max-w-md">
                Located in the heart of Banani, we're easily accessible and ready 
                to welcome you with authentic Thai hospitality.
              </p>
            </motion.div>

            <div className="grid sm:grid-cols-2 gap-6">
              {contactInfo.map((info, index) => (
                <motion.div
                  key={info.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.2 + index * 0.1 }}
                  className="flex gap-4"
                >
                  <div className="w-12 h-12 rounded-full bg-secondary/30 flex items-center justify-center shrink-0">
                    <info.icon className="w-5 h-5 text-secondary" />
                  </div>
                  <div>
                    <h3 className="font-display text-lg font-semibold text-primary-foreground mb-1">
                      {info.title}
                    </h3>
                    {info.details.map((detail) => (
                      <p key={detail} className="font-body text-primary-foreground/70 text-sm">
                        {detail}
                      </p>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="mt-10"
            >
              <Button variant="hero" size="lg">
                Get Directions
              </Button>
            </motion.div>
          </div>

          {/* Map Placeholder */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="relative"
          >
            <div className="bg-primary-foreground/10 rounded-2xl overflow-hidden shadow-elevated h-[450px] flex items-center justify-center">
              <div className="text-center p-8">
                <MapPin className="w-16 h-16 text-secondary mx-auto mb-4" />
                <h3 className="font-display text-2xl font-semibold text-primary-foreground mb-2">
                  Banani, Dhaka
                </h3>
                <p className="font-body text-primary-foreground/60 mb-6">
                  Road 11, House 42, Block E
                </p>
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3650.4898379147896!2d90.40205431498308!3d23.793994484569847!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3755c70a2d9f0a15%3A0x6ba0e0d6c4e6e9c0!2sBanani%2C%20Dhaka%201213!5e0!3m2!1sen!2sbd!4v1635000000000!5m2!1sen!2sbd"
                  width="100%"
                  height="300"
                  style={{ border: 0, borderRadius: '12px' }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="The Thai Way Location"
                  className="opacity-80"
                />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
