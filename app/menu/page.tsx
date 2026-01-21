"use client";

import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, Flame, Leaf } from "lucide-react";
import { Button } from "@/src/components/ui/button";
import { Navbar } from "@/src/components/Navbar";
import ChefsPicks from "@/src/components/ChefsPicksPremium";
import { ClosingTimePopup } from "@/src/components/ClosingTimePopup";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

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
import restaurantInterior from "@/src/assets/restaurant-interior.jpg";
import type { StaticImageData } from "next/image";

interface MenuItem {
  name: string;
  description: string;
  price: string;
  image: StaticImageData | string;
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
    id: "fried-items",
    name: "Fried Items",
    description: "Crispy and delicious fried specialties",
    items: [
      {
        name: "Fried Whole Fish in Spicy Hot Sauce",
        description: "Whole fish deep-fried and topped with spicy hot sauce",
        price: "৳ 500",
        image: springRolls,
        spicy: true,
      },
      {
        name: "Beef in Chilli Sauce",
        description: "Tender beef stir-fried with chilies in savory sauce",
        price: "৳ 500",
        image: satay,
        spicy: true,
      },
    ],
  },
  {
    id: "rice-items",
    name: "Rice Items",
    description: "Flavorful rice dishes",
    items: [
      {
        name: "Mango Sticky Rice with Coconut Ice Cream",
        description: "Sweet sticky rice with fresh mango and coconut ice cream",
        price: "৳ 500",
        image: mangoRice,
        popular: true,
      },
      {
        name: "Thai Fried Rice",
        description: "Classic Thai fried rice with vegetables and egg",
        price: "৳ 500",
        image: padThai,
      },
      {
        name: "Beef Fried Rice",
        description: "Fried rice with tender beef and vegetables",
        price: "৳ 500",
        image: drunkenNoodles,
      },
      {
        name: "Tom Yum Rice with Prawn",
        description: "Aromatic tom yum flavored rice with fresh prawns",
        price: "৳ 500",
        image: tomYum,
        spicy: true,
      },
      {
        name: "Lemon Thai Rice",
        description: "Fragrant lemon-infused Thai rice",
        price: "৳ 500",
        image: padThai,
      },
      {
        name: "Thai Milk Iced Tea",
        description: "Sweet and creamy Thai iced milk tea",
        price: "৳ 500",
        image: mangoRice,
      },
      {
        name: "Pineapple Fried Rice",
        description: "Sweet and savory rice with pineapple chunks",
        price: "৳ 500",
        image: padThai,
      },
      {
        name: "Mixed Lemon Tea",
        description: "Refreshing mixed lemon tea",
        price: "৳ 500",
        image: mangoRice,
      },
      {
        name: "Jasmine Rice",
        description: "Fragrant steamed jasmine rice",
        price: "৳ 500",
        image: padThai,
      },
      {
        name: "Iced Thai",
        description: "Classic iced Thai beverage",
        price: "৳ 500",
        image: mangoRice,
      },
    ],
  },
  {
    id: "curries",
    name: "Curries",
    description: "Rich and aromatic Thai curries",
    items: [
      {
        name: "Beef Fried Rice with Coconut Ice Cream",
        description: "Fried rice with beef topped with coconut ice cream",
        price: "৳ 500",
        image: greenCurry,
      },
      {
        name: "Thai Panang Beef Curry",
        description: "Rich Panang curry with tender beef",
        price: "৳ 500",
        image: redCurry,
        spicy: true,
      },
      {
        name: "Thai Green Curry",
        description: "Aromatic green curry with Thai herbs",
        price: "৳ 500",
        image: greenCurry,
        spicy: true,
        popular: true,
      },
      {
        name: "Basil Beef",
        description: "Beef stir-fried with holy basil and spices",
        price: "৳ 500",
        image: redCurry,
        spicy: true,
      },
      {
        name: "Chicken Green Curry",
        description: "Green curry with tender chicken pieces",
        price: "৳ 500",
        image: greenCurry,
        spicy: true,
      },
      {
        name: "Oriental Fish in Hot Sauce",
        description: "Fish prepared in spicy oriental sauce",
        price: "৳ 500",
        image: redCurry,
        spicy: true,
      },
    ],
  },
  {
    id: "stir-fry",
    name: "Stir Fry",
    description: "Wok-tossed specialties",
    items: [
      {
        name: "Garlic Stir Fry",
        description: "Stir-fried with aromatic garlic",
        price: "৳ 500",
        image: satay,
      },
      {
        name: "Chicken in Holy Basil",
        description: "Chicken stir-fried with holy basil",
        price: "৳ 500",
        image: springRolls,
        spicy: true,
      },
      {
        name: "Calamari Stir Fry",
        description: "Tender calamari stir-fried with vegetables",
        price: "৳ 500",
        image: satay,
      },
      {
        name: "Wok Charred Beef",
        description: "Beef charred in hot wok",
        price: "৳ 500",
        image: springRolls,
      },
      {
        name: "Mushroom in Oyster Sauce",
        description: "Fresh mushrooms in savory oyster sauce",
        price: "৳ 500",
        image: satay,
      },
      {
        name: "Chicken Whole Fish in Garlic Lime Sauce",
        description: "Whole fish with garlic lime sauce",
        price: "৳ 500",
        image: springRolls,
      },
      {
        name: "Beef in Black Pepper",
        description: "Beef with aromatic black pepper",
        price: "৳ 500",
        image: satay,
        spicy: true,
      },
    ],
  },
  {
    id: "drinks",
    name: "Drinks & Beverages",
    description: "Refreshing Thai drinks",
    items: [
      {
        name: "Coconut Shake",
        description: "Creamy coconut shake",
        price: "৳ 500",
        image: mangoRice,
      },
      {
        name: "Green Apple Rice",
        description: "Green apple flavored drink",
        price: "৳ 500",
        image: mangoRice,
      },
    ],
  },
  {
    id: "soups",
    name: "Soups",
    description: "Traditional Thai soups",
    items: [
      {
        name: "Tropical Cream Limeade",
        description: "Creamy tropical lime drink",
        price: "৳ 500",
        image: tomKha,
      },
      {
        name: "Seafood in Red Curry",
        description: "Mixed seafood in spicy red curry",
        price: "৳ 500",
        image: tomYum,
        spicy: true,
      },
      {
        name: "Thai Red Curry",
        description: "Classic Thai red curry",
        price: "৳ 500",
        image: redCurry,
        spicy: true,
      },
    ],
  },
  {
    id: "desserts",
    name: "Desserts",
    description: "Sweet Thai delights",
    items: [
      {
        name: "Coconut Ice Cream over Sticky Rice",
        description: "Coconut ice cream over sweet sticky rice",
        price: "৳ 500",
        image: mangoRice,
        popular: true,
      },
      {
        name: "Mango Tapioca Pudding",
        description: "Sweet tapioca pudding with fresh mango",
        price: "৳ 500",
        image: mangoRice,
      },
      {
        name: "Khao San Seafood Rice",
        description: "Special seafood rice",
        price: "৳ 500",
        image: padThai,
      },
    ],
  },
];

const categories = menuData.map((cat) => ({ id: cat.id, name: cat.name }));

// Chef's Picks - Premium Selection
const chefsPicks = [
  { 
    image: padThai, 
    label: "Classic Pad Thai",
    description: "Stir-fried rice noodles with shrimp, tofu, bean sprouts, and our signature tamarind sauce",
    price: "৳ 650"
  },
  { 
    image: greenCurry, 
    label: "Green Curry",
    description: "Aromatic Thai green curry with tender chicken, bamboo shoots, and Thai basil",
    price: "৳ 580"
  },
  { 
    image: tomYum, 
    label: "Tom Yum Goong",
    description: "Spicy and sour soup with jumbo prawns, mushrooms, and lemongrass",
    price: "৳ 720"
  },
  { 
    image: mangoRice, 
    label: "Mango Sticky Rice",
    description: "Sweet coconut sticky rice served with fresh ripe mango and coconut cream",
    price: "৳ 450"
  },
];

export default function Menu() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [isAutoRotating, setIsAutoRotating] = useState(true);
  const navRef = useRef<HTMLElement>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  // All category IDs including "all"
  const allCategoryIds = ["all", ...categories.map(cat => cat.id)];

  // Scroll active button into view on mobile
  useEffect(() => {
    if (scrollContainerRef.current) {
      const activeButton = scrollContainerRef.current.querySelector(`[data-category="${activeCategory}"]`) as HTMLButtonElement;
      if (activeButton) {
        activeButton.scrollIntoView({
          behavior: "smooth",
          block: "nearest",
          inline: "center"
        });
      }
    }
  }, [activeCategory]);

  // Auto-rotate categories every 4 seconds
  useEffect(() => {
    if (!isAutoRotating) return;

    const interval = setInterval(() => {
      setActiveCategory((prev) => {
        const currentIndex = allCategoryIds.indexOf(prev);
        const nextIndex = (currentIndex + 1) % allCategoryIds.length;
        return allCategoryIds[nextIndex];
      });
    }, 4000);

    return () => clearInterval(interval);
  }, [isAutoRotating, allCategoryIds]);

  // Stop auto-rotation when user manually selects a category
  const handleCategoryClick = (categoryId: string) => {
    setIsAutoRotating(false);
    setActiveCategory(categoryId);
    
    // Resume auto-rotation after 10 seconds of inactivity
    setTimeout(() => {
      setIsAutoRotating(true);
    }, 10000);
  };

  const currentCategory = activeCategory === "all" 
    ? { 
        id: "all", 
        name: "All Items", 
        description: "Explore our complete collection of authentic Thai dishes",
        items: menuData.flatMap(cat => cat.items)
      }
    : menuData.find((cat) => cat.id === activeCategory);

  useEffect(() => {
    if (!navRef.current) return;

    const ctx = gsap.context(() => {
      // Set initial state
      gsap.set(navRef.current, { y: 0, opacity: 1 });

      // Animate the navbar when scrolling
      ScrollTrigger.create({
        trigger: navRef.current,
        start: "top top+=80",
        onToggle: (self) => {
          if (self.isActive) {
            // When sticky - slide down animation
            gsap.fromTo(
              navRef.current,
              { y: -100, opacity: 0 },
              {
                y: 0,
                opacity: 1,
                duration: 0.6,
                ease: "power2.out",
              }
            );
          }
        },
      });
    }, navRef);

    return () => ctx.revert();
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      {/* Closing Time Popup */}
      <ClosingTimePopup delay={1000} />
      
      {/* Header */}
      <header className="bg-secondary py-20 relative overflow-hidden mt-20">
        {/* Background Image */}
        <div className="absolute inset-0">
          <Image
            src={restaurantInterior}
            alt="Restaurant background"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-r from-primary/95 via-primary/90 to-primary/85" />
        </div>
        
        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-3xl mx-auto"
          >
            <span className="inline-block font-body text-primary-foreground/80 text-sm uppercase tracking-[0.2em] mb-4">
              Explore Our
            </span>
            <h1 className="font-headline text-5xl md:text-6xl font-bold text-primary-foreground mb-4">
              Menu
            </h1>
            <p className="font-body text-primary-foreground/70 text-lg mx-auto">
              Authentic Thai dishes crafted with traditional recipes and fresh ingredients
            </p>
          </motion.div>
        </div>
      </header>

      {/* Chef's Picks Section */}
      <ChefsPicks picks={chefsPicks} />

      {/* Category Navigation */}
      <nav ref={navRef} className="sticky top-20 bg-background/95 backdrop-blur-md border-b border-border z-40 py-3 md:py-4">
        <div className="container mx-auto px-2 md:px-4">
          <div 
            ref={scrollContainerRef}
            className="flex md:justify-center gap-2 overflow-x-auto pb-1 px-4 md:px-0 snap-x snap-mandatory scroll-smooth scrollbar-hide"
          >
            <button
              data-category="all"
              onClick={() => handleCategoryClick("all")}
              className={`flex-shrink-0 snap-start px-4 md:px-6 py-2.5 md:py-3 rounded-full font-body text-xs md:text-sm font-medium whitespace-nowrap transition-all duration-300 ${
                activeCategory === "all"
                  ? "bg-secondary text-secondary-foreground shadow-lg shadow-secondary/25"
                  : "bg-muted text-muted-foreground hover:bg-muted/80"
              }`}
            >
              All
            </button>
            {categories.map((category) => (
              <button
                key={category.id}
                data-category={category.id}
                onClick={() => handleCategoryClick(category.id)}
                className={`flex-shrink-0 snap-start px-4 md:px-6 py-2.5 md:py-3 rounded-full font-body text-xs md:text-sm font-medium whitespace-nowrap transition-all duration-300 ${
                  activeCategory === category.id
                    ? "bg-secondary text-secondary-foreground shadow-lg shadow-secondary/25"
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
              <div className="text-center mb-16">
                <h2 className="font-cursive text-5xl md:text-6xl text-foreground mb-4">
                  {currentCategory.name}
                </h2>
                <p className="font-body text-muted-foreground text-lg">
                  {currentCategory.description}
                </p>
              </div>

              {/* Menu Items Grid */}
              <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-8 lg:gap-12">
                {currentCategory.items.map((item, index) => {
                  // Every 3rd item (index 2, 5, 8, etc.) spans full width on mobile
                  const isFullWidth = (index + 1) % 3 === 0;
                  
                  return (
                    <motion.div
                      key={item.name}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.4, delay: index * 0.05 }}
                      className={`group ${
                        isFullWidth 
                          ? "col-span-2 md:col-span-1" 
                          : "col-span-1"
                      }`}
                    >
                      {isFullWidth ? (
                        // Full width layout with image on left, content on right (mobile only)
                        <div className="md:hidden flex gap-3 h-full">
                          {/* Image - matches width of grid column */}
                          <div className="relative aspect-square flex-shrink-0 overflow-hidden rounded-xl" style={{ width: 'calc((100vw - 2rem - 1rem) / 2)' }}>
                            <Image
                              src={item.image}
                              alt={item.name}
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                            />
                            {item.popular && (
                              <div className="absolute top-2 left-2 bg-primary text-primary-foreground px-2 py-1 rounded-full text-[10px] font-semibold z-20">
                                Popular
                              </div>
                            )}
                          </div>

                          {/* Content */}
                          <div className="flex flex-col justify-center flex-1 min-w-0">
                            <h3 className="font-headline text-sm font-semibold text-foreground mb-1 leading-tight line-clamp-2">
                              {item.name}
                            </h3>
                            <p className="text-primary font-headline text-sm font-bold mb-1">
                              {item.price}
                            </p>
                            <p className="font-body text-muted-foreground text-xs leading-relaxed line-clamp-2">
                              {item.description}
                            </p>
                            {(item.spicy || item.vegetarian) && (
                              <div className="flex gap-1 mt-2">
                                {item.spicy && (
                                  <span className="text-red-500" title="Spicy">
                                    <Flame size={14} />
                                  </span>
                                )}
                                {item.vegetarian && (
                                  <span className="text-green-500" title="Vegetarian">
                                    <Leaf size={14} />
                                  </span>
                                )}
                              </div>
                            )}
                          </div>
                        </div>
                      ) : null}

                      {/* Standard vertical layout (always shown on desktop, shown on mobile for non-full-width items) */}
                      <div className={`${isFullWidth ? "hidden md:flex" : "flex"} flex-col h-full`}>
                        {/* Image */}
                        <div className="relative w-full aspect-square overflow-hidden rounded-xl md:rounded-2xl mb-3 md:mb-6">
                          <Image
                            src={item.image}
                            alt={item.name}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                          />
                          {item.popular && (
                            <div className="absolute top-2 left-2 md:top-4 md:left-4 bg-primary text-primary-foreground px-2 py-1 md:px-3 md:py-1.5 rounded-full text-[10px] md:text-xs font-semibold z-20">
                              Popular
                            </div>
                          )}
                        </div>

                        {/* Content */}
                        <div className="text-left flex flex-col items-start">
                          <h3 className="font-headline text-sm md:text-xl lg:text-2xl font-semibold text-foreground mb-1 md:mb-2 leading-tight line-clamp-2">
                            {item.name}
                          </h3>
                          <p className="text-primary font-headline text-sm md:text-lg font-bold mb-1 md:mb-3">
                            {item.price}
                          </p>
                          <p className="font-body text-muted-foreground text-xs md:text-sm leading-relaxed max-w-[280px] line-clamp-2 hidden md:block">
                            {item.description}
                          </p>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>
          )}
        </div>
      </main>

      {/* CTA Section */}
      <section className="py-16 bg-muted">
        <div className="container mx-auto px-4 text-center">
          <h3 className="font-headline text-2xl md:text-3xl font-bold text-foreground mb-4">
            Ready to Experience Thai Cuisine?
          </h3>
          <p className="font-cursive text-muted-foreground mb-8 max-w-md mx-auto">
            Reserve your table now and embark on a culinary journey to Thailand
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90">
              Reserve a Table
            </Button>
            <Button variant="outline" size="lg" asChild>
              <a href="tel:+8801234567890">Call Us Now</a>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}