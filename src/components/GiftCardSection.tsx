import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Gift, Mail, Calendar, Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import restaurantInterior from "@/assets/restaurant-interior.jpg";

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
    <section ref={sectionRef} className="relative">
      {/* Banner Section with Background Image */}
      <div className="relative h-[60vh] min-h-[400px] overflow-hidden">
        {/* Background Image */}
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${restaurantInterior})` }}
        />
        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-primary/80" />
        
        {/* Banner Content */}
        <div className="relative z-10 h-full flex flex-col items-center justify-center px-4">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="text-secondary font-medium tracking-widest uppercase text-sm mb-4"
          >
            Share the Flavors
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-display text-5xl md:text-6xl lg:text-7xl text-primary-foreground text-center leading-tight"
          >
            GIFT THE
          </motion.h2>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="font-display text-5xl md:text-6xl lg:text-7xl text-secondary text-center leading-tight"
          >
            THAI EXPERIENCE
          </motion.h2>
        </div>

        {/* Curved Bottom Edge */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg
            viewBox="0 0 1440 120"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-full h-auto"
            preserveAspectRatio="none"
          >
            <path
              d="M0 120V60C240 20 480 0 720 0C960 0 1200 20 1440 60V120H0Z"
              className="fill-background"
            />
          </svg>
        </div>
      </div>

      {/* Cards Section */}
      <div className="bg-background relative z-10 pb-20 md:pb-28">
        {/* Decorative elements on sides */}
        <div className="absolute top-0 left-8 md:left-16 opacity-30">
          <svg width="60" height="100" viewBox="0 0 60 100" className="text-secondary">
            <path d="M30 0 C30 30, 10 50, 30 100 M30 0 C30 30, 50 50, 30 100" stroke="currentColor" fill="none" strokeWidth="1"/>
          </svg>
        </div>
        <div className="absolute top-0 right-8 md:right-16 opacity-30">
          <svg width="60" height="100" viewBox="0 0 60 100" className="text-secondary">
            <path d="M30 0 C30 30, 10 50, 30 100 M30 0 C30 30, 50 50, 30 100" stroke="currentColor" fill="none" strokeWidth="1"/>
          </svg>
        </div>

        <div className="container mx-auto px-4 pt-8">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="text-muted-foreground max-w-2xl mx-auto text-lg text-center mb-12"
          >
            Give the gift of authentic Thai cuisine. Our gift cards make the perfect present 
            for food lovers and special occasions.
          </motion.p>

          {/* Gift Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {giftCards.map((card, index) => (
              <motion.div
                key={card.value}
                initial={{ opacity: 0, y: 40 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.4 + index * 0.1 }}
                className="group relative"
              >
                <div
                  className={`relative h-56 rounded-2xl overflow-hidden cursor-pointer transition-all duration-500 
                    ${card.popular 
                      ? "bg-gradient-to-br from-secondary via-accent to-gold-dark shadow-orange" 
                      : "bg-gradient-to-br from-primary via-navy to-primary shadow-soft"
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
            transition={{ duration: 0.5, delay: 0.8 }}
            className="flex flex-wrap justify-center gap-6 md:gap-10 mb-10"
          >
            {features.map((feature, index) => (
              <div key={index} className="flex items-center gap-2 text-muted-foreground">
                <feature.icon className="w-5 h-5 text-secondary" />
                <span className="text-sm md:text-base">{feature.text}</span>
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
            <Button variant="hero" size="xl">
              Purchase Gift Card
            </Button>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
