"use client";

import { motion } from "framer-motion";

export function VisionSection() {
  return (
    <section className="py-16 md:py-20 bg-background">
      <div className="container mx-auto px-6 md:px-8">
        <motion.div 
          className="max-w-3xl mx-auto text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          {/* Decorative element */}
          <div className="flex items-center justify-center gap-4 mb-6">
            <span className="h-px w-12 bg-primary/40"></span>
            <span className="text-primary text-2xl">✦</span>
            <span className="h-px w-12 bg-primary/40"></span>
          </div>

          {/* Main headline */}
          <h2 
            className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6 leading-tight"
            style={{ fontFamily: "'Good Brush', cursive" }}
          >
            Where Tradition Meets Soul
          </h2>

          {/* Vision statement */}
          <p className="font-body text-muted-foreground text-lg md:text-xl leading-relaxed mb-4">
            At Khao San, we believe food is more than nourishment—it&apos;s a journey. 
            Every dish tells a story of Thailand&apos;s rich culinary heritage, crafted 
            with authentic recipes passed down through generations.
          </p>

          <p className="font-body text-muted-foreground text-base md:text-lg leading-relaxed">
            We bring the vibrant flavors of Bangkok&apos;s legendary street to your table, 
            creating moments that connect hearts and cultures, one bite at a time.
          </p>

          {/* Decorative bottom element */}
          <div className="flex items-center justify-center gap-2 mt-8">
            <span className="h-1 w-1 rounded-full bg-primary/60"></span>
            <span className="h-1 w-1 rounded-full bg-primary/40"></span>
            <span className="h-1 w-1 rounded-full bg-primary/20"></span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
