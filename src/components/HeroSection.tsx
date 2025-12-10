import { motion } from "framer-motion";
import restaurantInterior from "@/assets/restaurant-interior.jpg";

export function HeroSection() {
  return (
    <section id="home" className="relative pt-24 pb-16 bg-background overflow-hidden">
      {/* Subtle gradient accent */}
      <div className="absolute top-0 right-0 w-1/2 h-96 bg-gradient-to-bl from-secondary/10 to-transparent pointer-events-none" />
      <div className="absolute bottom-1/4 left-0 w-64 h-64 bg-secondary/5 rounded-full blur-3xl pointer-events-none" />
      
      <div className="container mx-auto px-6 md:px-12">
        {/* Large Title */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative"
        >
          <h1 className="font-display text-[12vw] md:text-[10vw] lg:text-[9vw] font-bold text-foreground leading-[0.85] tracking-tight uppercase">
            THE THAI
            <br />
            <span className="text-secondary">WAY</span>
          </h1>
          
          {/* Thai Script Accent */}
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="absolute right-0 top-1/4 md:top-1/3 font-body text-secondary text-lg md:text-xl tracking-widest"
          >
            เดอะไทยเวย์
          </motion.span>
        </motion.div>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="font-body text-lg md:text-xl text-foreground mt-8 mb-10 max-w-md"
        >
          Discover an exquisite <em className="font-serif not-italic text-secondary">authentic Thai</em> culinary journey.
        </motion.p>

        {/* Hero Image with orange border accent */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="relative w-full md:w-[85%] mx-auto"
        >
          <div className="absolute -inset-1 bg-gradient-to-r from-secondary via-primary to-secondary opacity-20 blur-sm" />
          <img
            src={restaurantInterior}
            alt="The Thai Way restaurant interior"
            className="relative w-full h-[50vh] md:h-[60vh] object-cover"
          />
        </motion.div>
      </div>
    </section>
  );
}
