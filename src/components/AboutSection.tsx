import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import interiorImage from "@/assets/restaurant-interior.jpg";

export function AboutSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="py-24 bg-background relative overflow-hidden">
      {/* Decorative Element */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      
      <div className="container mx-auto px-4">
        <div ref={ref} className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative z-10 rounded-2xl overflow-hidden shadow-elevated">
              <img
                src={interiorImage}
                alt="The Thai Way restaurant interior"
                className="w-full h-[500px] object-cover"
              />
            </div>
            {/* Decorative Frame */}
            <div className="absolute -bottom-6 -right-6 w-full h-full border-4 border-primary rounded-2xl -z-0" />
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <span className="inline-block font-body text-primary text-sm uppercase tracking-[0.2em] mb-4">
              Our Story
            </span>
            
            <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-6 leading-tight">
              Crafted with{" "}
              <span className="text-primary">Passion</span>
            </h2>
            
            <div className="w-20 h-1 bg-primary mb-8" />
            
            <p className="font-body text-muted-foreground text-lg leading-relaxed mb-6">
              Nestled in the heart of Dhaka, The Thai Way brings the authentic flavors 
              of Thailand to Bangladesh. Our chefs, trained in Bangkok, craft each dish 
              with traditional techniques and the freshest ingredients.
            </p>
            
            <p className="font-body text-muted-foreground text-lg leading-relaxed mb-8">
              From the aromatic Tom Yum to the perfect Pad Thai, every recipe tells a 
              story of Thai culinary heritage — adapted with love for the Bangladeshi palate.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6">
              {[
                { number: "10+", label: "Years Experience" },
                { number: "50+", label: "Thai Dishes" },
                { number: "5★", label: "Rating" },
              ].map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.4 + index * 0.1 }}
                  className="text-center"
                >
                  <span className="font-display text-3xl md:text-4xl font-bold text-primary">
                    {stat.number}
                  </span>
                  <p className="font-body text-muted-foreground text-sm mt-1">
                    {stat.label}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
