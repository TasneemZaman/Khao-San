import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Link } from "react-router-dom";
import { Play, ArrowLeft } from "lucide-react";
import { Navbar } from "@/src/components/Navbar";
import { Footer } from "@/src/components/Footer";
import restaurantInterior from "@/src/assets/restaurant-interior.jpg";
import padThai from "@/src/assets/pad-thai.jpg";
import greenCurry from "@/src/assets/green-curry.jpg";
import tomYum from "@/src/assets/tom-yum.jpg";

const journeyMilestones = [
  {
    year: "2020",
    image: restaurantInterior,
    title: "The Beginning",
  },
  {
    year: "2021",
    image: greenCurry,
    title: "Growing Strong",
  },
  {
    year: "2022",
    image: tomYum,
    title: "Expanding Horizons",
  },
];

export default function About() {
  const journeyRef = useRef(null);
  const galleryRef = useRef(null);
  const journeyInView = useInView(journeyRef, { once: true, margin: "-100px" });
  const galleryInView = useInView(galleryRef, { once: true, margin: "-100px" });

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Section */}
      <section className="pt-32 pb-16 bg-background">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h1 className="font-display text-5xl md:text-7xl font-bold text-foreground mb-4 uppercase tracking-tight">
              Our Story
            </h1>
            <p className="font-body text-secondary text-lg tracking-widest italic">
              — Crafted with Care —
            </p>
          </motion.div>

          {/* Video Section */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative max-w-4xl mx-auto rounded-2xl overflow-hidden shadow-elevated"
          >
            <img
              src={restaurantInterior}
              alt="Khao San restaurant interior"
              className="w-full h-[50vh] object-cover"
            />
            {/* Overlay */}
            <div className="absolute inset-0 bg-foreground/30" />
            {/* Play Button & Text */}
            <div className="absolute inset-0 flex items-center justify-center gap-4">
              <span className="font-display text-2xl md:text-4xl font-bold text-background uppercase tracking-wider">
                Our
              </span>
              <button className="w-16 h-16 md:w-20 md:h-20 rounded-full bg-background flex items-center justify-center hover:scale-110 transition-transform shadow-lg">
                <Play className="w-6 h-6 md:w-8 md:h-8 text-foreground ml-1" fill="currentColor" />
              </button>
              <span className="font-display text-2xl md:text-4xl font-bold text-background uppercase tracking-wider">
                Story
              </span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Journey Section */}
      <section ref={journeyRef} className="py-20 bg-muted">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={journeyInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <span className="font-body text-secondary text-sm uppercase tracking-[0.2em] mb-4 block">
              Our Journey
            </span>
            <h2 className="font-display text-2xl md:text-3xl font-semibold text-foreground max-w-2xl mx-auto">
              Khao San is more than a restaurant. It is a gathering place for friends
            </h2>
          </motion.div>

          {/* Timeline */}
          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-secondary/30 -translate-y-1/2 hidden md:block" />

            {/* Milestone Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
              {journeyMilestones.map((milestone, index) => (
                <motion.div
                  key={milestone.year}
                  initial={{ opacity: 0, y: 40 }}
                  animate={journeyInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.2 + index * 0.15 }}
                  className="relative group"
                >
                  <div className="relative overflow-hidden rounded-xl shadow-soft">
                    <img
                      src={milestone.image}
                      alt={milestone.title}
                      className="w-full h-64 md:h-72 object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    {/* Year Overlay */}
                    <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-foreground/80 to-transparent p-6">
                      <span className="font-display text-4xl md:text-5xl font-bold text-background">
                        {milestone.year}
                      </span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section ref={galleryRef} className="py-24 bg-background overflow-hidden">
        <div className="container mx-auto px-4">
          <div className="relative flex flex-col md:flex-row items-center justify-center gap-4 md:gap-0">
            {/* Left Image - overlapping */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={galleryInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative z-10 md:-mr-16 md:mt-32"
            >
              <div className="rounded-2xl overflow-hidden shadow-elevated">
                <img
                  src={greenCurry}
                  alt="Delicious Thai green curry"
                  className="w-64 h-80 md:w-72 md:h-96 object-cover"
                />
              </div>
            </motion.div>

            {/* Center Image - main */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={galleryInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8 }}
              className="relative z-20"
            >
              <div className="rounded-2xl overflow-hidden shadow-elevated">
                <img
                  src={padThai}
                  alt="Authentic Pad Thai"
                  className="w-80 h-72 md:w-[450px] md:h-[350px] object-cover"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-secondary">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8 text-center">
            {[
              {
                title: "Authentic Flavors",
                description: "Every dish is prepared using traditional Thai recipes passed down through generations.",
              },
              {
                title: "Fresh Ingredients",
                description: "We source the finest local and imported ingredients to ensure quality in every bite.",
              },
              {
                title: "Warm Hospitality",
                description: "Experience genuine Thai hospitality that makes you feel right at home.",
              },
            ].map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                className="p-8"
              >
                <h3 className="font-display text-xl font-semibold text-primary-foreground mb-3">
                  {value.title}
                </h3>
                <p className="font-body text-primary-foreground/70">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
