import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Gift, Mail, Calendar, Heart, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import restaurantInterior from "@/assets/restaurant-interior.jpg";
import giftCard1 from "@/assets/gift-card-1.png";
import giftCard2 from "@/assets/gift-card-2.png";

const features = [
  { icon: Gift, text: "Perfect for any occasion" },
  { icon: Mail, text: "Instant email delivery" },
  { icon: Calendar, text: "Never expires" },
  { icon: Heart, text: "Personalized message option" },
];

export const GiftCardSection = () => {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  return (
    <section ref={sectionRef} className="relative overflow-hidden">
      {/* Full section background */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary to-navy" />
      
      {/* Decorative circles */}
      <div className="absolute top-20 left-10 w-64 h-64 bg-secondary/10 rounded-full blur-3xl" />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-secondary/5 rounded-full blur-3xl" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] border border-secondary/10 rounded-full" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] border border-secondary/5 rounded-full" />

      <div className="relative z-10 py-24 md:py-32">
        <div className="container mx-auto px-4">
          {/* Header */}
          <div className="text-center mb-16">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 bg-secondary/20 px-4 py-2 rounded-full mb-6"
            >
              <Sparkles className="w-4 h-4 text-secondary" />
              <span className="text-secondary font-medium tracking-widest uppercase text-xs">
                Share the Flavors
              </span>
            </motion.div>
            
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="font-display text-4xl md:text-6xl lg:text-7xl text-primary-foreground text-center leading-tight mb-4"
            >
              Gift The <span className="text-secondary">Thai Experience</span>
            </motion.h2>
            
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-primary-foreground/70 max-w-xl mx-auto text-lg"
            >
              The perfect present for food lovers and special occasions
            </motion.p>
          </div>

          {/* Innovative Card Display - Stacked/Fanned Layout */}
          <div className="relative flex items-center justify-center mb-16 min-h-[400px]">
            {/* Back Card - Rotated */}
            <motion.div
              initial={{ opacity: 0, x: -100, rotate: -15 }}
              animate={isInView ? { opacity: 1, x: 0, rotate: -8 } : {}}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="absolute z-10 group cursor-pointer"
              style={{ transformOrigin: "center bottom" }}
            >
              <div className="relative rounded-2xl overflow-hidden shadow-2xl transition-all duration-500 group-hover:rotate-0 group-hover:scale-105 group-hover:z-30">
                <img
                  src={giftCard1}
                  alt="The Thai Way Gift Card"
                  className="w-[280px] md:w-[380px] h-auto object-cover rotate-90"
                />
                {/* Shine effect */}
                <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>
            </motion.div>

            {/* Front Card - Main */}
            <motion.div
              initial={{ opacity: 0, x: 100, rotate: 15 }}
              animate={isInView ? { opacity: 1, x: 0, rotate: 8 } : {}}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="relative z-20 group cursor-pointer"
              style={{ transformOrigin: "center bottom" }}
            >
              <div className="relative rounded-2xl overflow-hidden shadow-2xl transition-all duration-500 group-hover:rotate-0 group-hover:scale-105 group-hover:z-30">
                <img
                  src={giftCard2}
                  alt="The Thai Way Gift Card - BDT 3,000"
                  className="w-[280px] md:w-[380px] h-auto object-cover rotate-90"
                />
                {/* Shine effect */}
                <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>
              
              {/* Floating badge */}
              <motion.div
                initial={{ opacity: 0, scale: 0 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.5, delay: 0.8 }}
                className="absolute -top-4 -right-4 bg-secondary text-secondary-foreground px-4 py-2 rounded-full shadow-orange font-semibold text-sm"
              >
                Most Popular
              </motion.div>
            </motion.div>

            {/* Decorative elements around cards */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ duration: 1, delay: 0.6 }}
              className="absolute -bottom-8 left-1/2 -translate-x-1/2 flex gap-3"
            >
              {[...Array(5)].map((_, i) => (
                <div
                  key={i}
                  className="w-2 h-2 rounded-full bg-secondary/40"
                  style={{ animationDelay: `${i * 0.1}s` }}
                />
              ))}
            </motion.div>
          </div>

          {/* Features in elegant cards */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.7 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12"
          >
            {features.map((feature, index) => (
              <div
                key={index}
                className="bg-primary-foreground/5 backdrop-blur-sm border border-primary-foreground/10 rounded-xl p-4 text-center hover:bg-primary-foreground/10 transition-colors"
              >
                <feature.icon className="w-6 h-6 text-secondary mx-auto mb-2" />
                <span className="text-primary-foreground/80 text-sm">{feature.text}</span>
              </div>
            ))}
          </motion.div>

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.9 }}
            className="text-center"
          >
            <Button 
              variant="gold" 
              size="xl"
              className="bg-secondary hover:bg-secondary/90 text-secondary-foreground shadow-orange"
            >
              Purchase Gift Card
            </Button>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
