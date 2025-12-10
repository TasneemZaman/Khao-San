import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import greenCurry from "@/assets/green-curry.jpg";
import tomYum from "@/assets/tom-yum.jpg";
import mangoRice from "@/assets/mango-sticky-rice.jpg";

const featuredDishes = [
  {
    name: "Thai Green Curry",
    description: "Creamy coconut curry with tender chicken, Thai eggplant, and fragrant basil",
    price: "৳ 850",
    image: greenCurry,
    tag: "Chef's Special",
  },
  {
    name: "Tom Yum Goong",
    description: "Iconic hot and sour soup with prawns, mushrooms, and lemongrass",
    price: "৳ 750",
    image: tomYum,
    tag: "Popular",
  },
  {
    name: "Mango Sticky Rice",
    description: "Sweet coconut rice with fresh mango and coconut cream drizzle",
    price: "৳ 450",
    image: mangoRice,
    tag: "Dessert",
  },
];

export function MenuSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="menu" className="py-24 bg-cream-dark relative">
      {/* Thai Pattern Background */}
      <div className="absolute inset-0 thai-pattern opacity-30" />
      
      <div className="container mx-auto px-4 relative z-10">
        {/* Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block font-body text-secondary text-sm uppercase tracking-[0.2em] mb-4">
            Our Specialties
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-4">
            Chef's Special
          </h2>
          <p className="font-body text-muted-foreground text-lg max-w-2xl mx-auto">
            Discover our most beloved dishes, prepared with authentic Thai ingredients 
            and traditional cooking methods
          </p>
        </motion.div>

        {/* Dishes Grid */}
        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {featuredDishes.map((dish, index) => (
            <motion.div
              key={dish.name}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 + index * 0.1 }}
              className="group"
            >
              <div className="bg-card rounded-2xl overflow-hidden shadow-soft hover:shadow-elevated transition-all duration-500 h-full">
                {/* Image */}
                <div className="relative overflow-hidden h-64">
                  <img
                    src={dish.image}
                    alt={dish.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="bg-secondary text-secondary-foreground px-3 py-1 rounded-full text-xs font-semibold font-body">
                      {dish.tag}
                    </span>
                  </div>
                </div>
                
                {/* Content */}
                <div className="p-6">
                  <div className="flex justify-between items-start mb-3">
                    <h3 className="font-display text-xl font-semibold text-foreground">
                      {dish.name}
                    </h3>
                    <span className="font-display text-xl font-bold text-secondary">
                      {dish.price}
                    </span>
                  </div>
                  <p className="font-body text-muted-foreground text-sm leading-relaxed">
                    {dish.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="text-center"
        >
          <Button variant="gold" size="lg" asChild>
            <Link to="/menu">
              View Full Menu
            </Link>
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
