import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

export function AboutSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="py-20 bg-background">
      {/* Horizontal Line */}
      <div className="container mx-auto px-6 md:px-12">
        <motion.div
          initial={{ scaleX: 0 }}
          animate={isInView ? { scaleX: 1 } : {}}
          transition={{ duration: 0.8 }}
          className="h-px bg-border origin-left mb-16"
        />
      </div>

      <div className="container mx-auto px-6 md:px-12" ref={ref}>
        <div className="grid md:grid-cols-2 gap-12 md:gap-20">
          {/* Left Column */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <p className="font-body text-xl md:text-2xl leading-relaxed text-foreground">
              With a <em className="font-serif not-italic">humble start</em> as a cozy eatery, our{" "}
              <em className="font-serif not-italic">Thai</em> restaurant's journey began with a 
              passion for authentic flavors.
            </p>
          </motion.div>

          {/* Right Column */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <p className="font-body text-base md:text-lg leading-relaxed text-muted-foreground">
              Nestled in the heart of Dhaka, The Thai Way brings authentic Thai 
              cuisine to Bangladesh. Our chefs, trained in Bangkok, craft each dish 
              with traditional techniques and the freshest ingredients.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
