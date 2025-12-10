import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Gift, Mail, Calendar, Heart } from "lucide-react";
import { Button } from "@/components/ui/button";

const giftCards = [
  {
    value: "৳1,000",
    label: "Starter",
    description: "Perfect for a quick bite",
    popular: false,
  },
  {
    value: "৳2,500",
    label: "Classic",
    description: "Ideal for two",
    popular: true,
  },
  {
    value: "৳5,000",
    label: "Premium",
    description: "A full Thai feast",
    popular: false,
  },
  {
    value: "Custom",
    label: "Your Choice",
    description: "Any amount you prefer",
    popular: false,
  },
];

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
    <section
      ref={sectionRef}
      className="py-20 md:py-28 bg-gradient-to-b from-background to-secondary/20 relative overflow-hidden"
    >
      {/* Decorative background elements */}
      <div className="absolute inset-0 thai-pattern opacity-30" />
      
      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 md:mb-16"
        >
          <span className="text-primary font-medium tracking-widest uppercase text-sm mb-4 block">
            Share the Flavors
          </span>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl text-foreground mb-4">
            Gift The Thai Experience
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Give the gift of authentic Thai cuisine. Our gift cards make the perfect present 
            for food lovers and special occasions.
          </p>
        </motion.div>

        {/* Gift Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {giftCards.map((card, index) => (
            <motion.div
              key={card.value}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group relative"
            >
              <div
                className={`relative h-56 rounded-2xl overflow-hidden cursor-pointer transition-all duration-500 
                  ${card.popular 
                    ? "bg-gradient-to-br from-primary via-gold to-gold-dark shadow-gold" 
                    : "bg-gradient-to-br from-secondary via-navy to-navy-dark shadow-soft"
                  }
                  hover:shadow-elevated hover:-translate-y-2`}
              >
                {/* Thai pattern overlay */}
                <div className="absolute inset-0 thai-pattern opacity-20" />
                
                {/* Popular badge */}
                {card.popular && (
                  <div className="absolute top-3 right-3 bg-background/90 text-foreground text-xs font-semibold px-3 py-1 rounded-full">
                    Most Popular
                  </div>
                )}

                {/* Card content */}
                <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center">
                  <span className={`text-sm font-medium tracking-wider uppercase mb-2 
                    ${card.popular ? "text-primary-foreground/80" : "text-secondary-foreground/80"}`}>
                    {card.label}
                  </span>
                  <span className={`font-display text-4xl md:text-5xl font-bold mb-2
                    ${card.popular ? "text-primary-foreground" : "text-secondary-foreground"}`}>
                    {card.value}
                  </span>
                  <span className={`text-sm 
                    ${card.popular ? "text-primary-foreground/70" : "text-secondary-foreground/70"}`}>
                    {card.description}
                  </span>
                </div>

                {/* Decorative border */}
                <div className="absolute inset-2 border border-current/20 rounded-xl pointer-events-none" />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Features */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="flex flex-wrap justify-center gap-6 md:gap-10 mb-10"
        >
          {features.map((feature, index) => (
            <div key={index} className="flex items-center gap-2 text-muted-foreground">
              <feature.icon className="w-5 h-5 text-primary" />
              <span className="text-sm md:text-base">{feature.text}</span>
            </div>
          ))}
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="text-center"
        >
          <Button variant="hero" size="xl">
            Purchase Gift Card
          </Button>
        </motion.div>
      </div>
    </section>
  );
};
