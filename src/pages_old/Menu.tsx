import { useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowLeft, Flame, Leaf } from "lucide-react";
import { Button } from "@/src/components/ui/button";

// Import images
import springRolls from "@/src/assets/spring-rolls.jpg";
import satay from "@/src/assets/satay.jpg";
import tomYum from "@/src/assets/tom-yum.jpg";
import tomKha from "@/src/assets/tom-kha.jpg";
import greenCurry from "@/src/assets/green-curry.jpg";
import redCurry from "@/src/assets/red-curry.jpg";
import padThai from "@/src/assets/pad-thai.jpg";
import drunkenNoodles from "@/src/assets/drunken-noodles.jpg";
import mangoRice from "@/src/assets/mango-sticky-rice.jpg";

interface MenuItem {
  name: string;
  description: string;
  price: string;
  image: string;
  spicy?: boolean;
  vegetarian?: boolean;
  popular?: boolean;
}

interface MenuCategory {
  id: string;
  name: string;
  description: string;
  items: MenuItem[];
}

const menuData: MenuCategory[] = [
  {
    id: "appetizers",
    name: "Appetizers",
    description: "Start your journey with our authentic Thai starters",
    items: [
      {
        name: "Thai Spring Rolls",
        description: "Crispy golden rolls stuffed with vegetables and glass noodles, served with sweet chili sauce",
        price: "৳ 350",
        image: springRolls,
        vegetarian: true,
      },
      {
        name: "Chicken Satay",
        description: "Tender grilled chicken skewers marinated in Thai spices, served with peanut sauce and cucumber relish",
        price: "৳ 450",
        image: satay,
        popular: true,
      },
      {
        name: "Fresh Spring Rolls",
        description: "Rice paper rolls filled with prawns, herbs, and vermicelli with hoisin dipping sauce",
        price: "৳ 380",
        image: springRolls,
      },
      {
        name: "Thai Fish Cakes",
        description: "Aromatic fish cakes with red curry paste, kaffir lime leaves, and long beans",
        price: "৳ 420",
        image: satay,
        spicy: true,
      },
    ],
  },
  {
    id: "soups",
    name: "Soups",
    description: "Warming broths infused with Thai herbs and spices",
    items: [
      {
        name: "Tom Yum Goong",
        description: "Iconic hot and sour soup with prawns, mushrooms, lemongrass, and lime leaves",
        price: "৳ 750",
        image: tomYum,
        spicy: true,
        popular: true,
      },
      {
        name: "Tom Kha Gai",
        description: "Creamy coconut soup with chicken, galangal, mushrooms, and aromatic herbs",
        price: "৳ 650",
        image: tomKha,
      },
      {
        name: "Tom Yum Vegetable",
        description: "Classic hot and sour soup with tofu and fresh market vegetables",
        price: "৳ 550",
        image: tomYum,
        vegetarian: true,
        spicy: true,
      },
      {
        name: "Clear Soup",
        description: "Light clear broth with minced chicken, tofu, and vegetables",
        price: "৳ 450",
        image: tomKha,
      },
    ],
  },
  {
    id: "curries",
    name: "Curries",
    description: "Rich and aromatic curries prepared with fresh coconut milk",
    items: [
      {
        name: "Thai Green Curry",
        description: "Creamy green curry with your choice of protein, Thai eggplant, bamboo shoots, and basil",
        price: "৳ 850",
        image: greenCurry,
        spicy: true,
        popular: true,
      },
      {
        name: "Thai Red Curry",
        description: "Rich red curry with coconut cream, bell peppers, bamboo shoots, and Thai basil",
        price: "৳ 850",
        image: redCurry,
        spicy: true,
      },
      {
        name: "Massaman Curry",
        description: "Mild aromatic curry with potatoes, onions, peanuts, and tender beef",
        price: "৳ 950",
        image: greenCurry,
      },
      {
        name: "Panang Curry",
        description: "Thick and creamy curry with kaffir lime, peanuts, and your choice of protein",
        price: "৳ 880",
        image: redCurry,
        spicy: true,
      },
    ],
  },
  {
    id: "noodles",
    name: "Noodles & Rice",
    description: "Classic Thai noodle and rice dishes cooked to perfection",
    items: [
      {
        name: "Pad Thai",
        description: "Thailand's famous stir-fried rice noodles with prawns, egg, bean sprouts, and peanuts",
        price: "৳ 680",
        image: padThai,
        popular: true,
      },
      {
        name: "Pad Kee Mao",
        description: "Spicy drunken noodles with wide rice noodles, basil, chili, and mixed vegetables",
        price: "৳ 650",
        image: drunkenNoodles,
        spicy: true,
      },
      {
        name: "Pad See Ew",
        description: "Wide rice noodles stir-fried with egg, Chinese broccoli, and sweet soy sauce",
        price: "৳ 620",
        image: padThai,
      },
      {
        name: "Thai Fried Rice",
        description: "Jasmine rice wok-fried with egg, onions, tomatoes, and your choice of protein",
        price: "৳ 580",
        image: drunkenNoodles,
      },
      {
        name: "Pineapple Fried Rice",
        description: "Sweet and savory fried rice with pineapple, cashews, raisins, and curry powder",
        price: "৳ 650",
        image: padThai,
      },
    ],
  },
  {
    id: "desserts",
    name: "Desserts",
    description: "Sweet endings to your Thai culinary journey",
    items: [
      {
        name: "Mango Sticky Rice",
        description: "Sweet coconut sticky rice served with fresh ripe mango and coconut cream drizzle",
        price: "৳ 450",
        image: mangoRice,
        popular: true,
      },
      {
        name: "Thai Tea Ice Cream",
        description: "Creamy homemade ice cream infused with authentic Thai tea flavor",
        price: "৳ 280",
        image: mangoRice,
      },
      {
        name: "Coconut Pudding",
        description: "Silky coconut milk pudding topped with palm sugar syrup and toasted coconut",
        price: "৳ 320",
        image: mangoRice,
        vegetarian: true,
      },
      {
        name: "Fried Banana",
        description: "Crispy battered banana fritters served with vanilla ice cream and honey",
        price: "৳ 350",
        image: mangoRice,
        vegetarian: true,
      },
    ],
  },
];

const categories = menuData.map((cat) => ({ id: cat.id, name: cat.name }));

export default function Menu() {
  const [activeCategory, setActiveCategory] = useState("appetizers");

  const currentCategory = menuData.find((cat) => cat.id === activeCategory);

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-secondary py-20 relative overflow-hidden">
        <div className="absolute inset-0 thai-pattern opacity-20" />
        <div className="container mx-auto px-4 relative z-10">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-cream/70 hover:text-primary transition-colors mb-8"
          >
            <ArrowLeft className="w-4 h-4" />
            <span className="font-body text-sm">Back to Home</span>
          </Link>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block font-body text-gold text-sm uppercase tracking-[0.2em] mb-4">
              Explore Our
            </span>
            <h1 className="font-display text-5xl md:text-6xl font-bold text-cream mb-4">
              Menu
            </h1>
            <p className="font-body text-cream/70 text-lg max-w-xl">
              Authentic Thai dishes crafted with traditional recipes and fresh ingredients
            </p>
          </motion.div>
        </div>
      </header>

      {/* Category Navigation */}
      <nav className="sticky top-0 bg-background/95 backdrop-blur-md border-b border-border z-40 py-4">
        <div className="container mx-auto px-4">
          <div className="flex justify-center gap-2 overflow-x-auto pb-2 scrollbar-hide">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                className={`px-6 py-3 rounded-full font-body text-sm font-medium whitespace-nowrap transition-all duration-300 ${
                  activeCategory === category.id
                    ? "bg-secondary text-secondary-foreground shadow-orange"
                    : "bg-muted text-muted-foreground hover:bg-muted/80"
                }`}
              >
                {category.name}
              </button>
            ))}
          </div>
        </div>
      </nav>

      {/* Menu Content */}
      <main className="py-16">
        <div className="container mx-auto px-4">
          {currentCategory && (
            <motion.div
              key={currentCategory.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
            >
              {/* Category Header */}
              <div className="text-center mb-12">
                <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-3">
                  {currentCategory.name}
                </h2>
                <p className="font-body text-muted-foreground">
                  {currentCategory.description}
                </p>
              </div>

              {/* Menu Items Grid */}
              <div className="grid md:grid-cols-2 gap-6">
                {currentCategory.items.map((item, index) => (
                  <motion.div
                    key={item.name}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                    className="group bg-card rounded-2xl overflow-hidden shadow-soft hover:shadow-elevated transition-all duration-500 flex"
                  >
                    {/* Image */}
                    <div className="relative w-32 md:w-40 shrink-0 overflow-hidden">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                      />
                      {item.popular && (
                        <div className="absolute top-2 left-2 bg-primary text-primary-foreground px-2 py-1 rounded-full text-xs font-semibold">
                          Popular
                        </div>
                      )}
                    </div>

                    {/* Content */}
                    <div className="flex-1 p-5 flex flex-col justify-between">
                      <div>
                        <div className="flex items-start justify-between gap-2 mb-2">
                          <h3 className="font-display text-lg font-semibold text-foreground group-hover:text-primary transition-colors">
                            {item.name}
                          </h3>
                          <span className="font-display text-lg font-bold text-primary whitespace-nowrap">
                            {item.price}
                          </span>
                        </div>
                        <p className="font-body text-muted-foreground text-sm leading-relaxed line-clamp-2">
                          {item.description}
                        </p>
                      </div>

                      {/* Tags */}
                      <div className="flex gap-2 mt-3">
                        {item.spicy && (
                          <span className="inline-flex items-center gap-1 bg-accent/10 text-accent px-2 py-1 rounded-full text-xs font-medium">
                            <Flame className="w-3 h-3" />
                            Spicy
                          </span>
                        )}
                        {item.vegetarian && (
                          <span className="inline-flex items-center gap-1 bg-green-100 text-green-700 px-2 py-1 rounded-full text-xs font-medium">
                            <Leaf className="w-3 h-3" />
                            Vegetarian
                          </span>
                        )}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}
        </div>
      </main>

      {/* CTA Section */}
      <section className="py-16 bg-cream-dark">
        <div className="container mx-auto px-4 text-center">
          <h3 className="font-display text-2xl md:text-3xl font-bold text-foreground mb-4">
            Ready to Experience Thai Cuisine?
          </h3>
          <p className="font-body text-muted-foreground mb-8 max-w-md mx-auto">
            Reserve your table now and embark on a culinary journey to Thailand
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="gold" size="lg">
              Reserve a Table
            </Button>
            <Button variant="outline" size="lg" asChild>
              <a href="tel:+8801234567890">Call Us Now</a>
            </Button>
          </div>
        </div>
      </section>

      {/* Footer Note */}
      <footer className="bg-secondary py-8">
        <div className="container mx-auto px-4 text-center">
          <p className="font-body text-cream/60 text-sm">
            All prices include VAT. Please inform our staff of any allergies.
          </p>
          <Link
            to="/"
            className="inline-block mt-4 font-display text-xl font-bold text-primary hover:text-gold-light transition-colors"
          >
            Khao San
          </Link>
        </div>
      </footer>
    </div>
  );
}
