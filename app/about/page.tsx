"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { Play, ArrowLeft } from "lucide-react";
import { Navbar } from "@/src/components/Navbar";
import RestaurantTimeline from "@/src/components/RestaurantTimeline";
import BranchesTimeline from "@/src/components/BranchesTimeline";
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

// Timeline events for the restaurant's history - showing key milestones
const timelineEvents = [
  {
    year: "2015",
    title: "The Beginning",
    description: "Our first location opened in the heart of the city, bringing authentic Thai flavors to the community with passion and dedication.",
    image: restaurantInterior.src,
  },
  {
    year: "2020",
    title: "Adapting Together",
    description: "Navigated challenges by introducing delivery services and takeout options, staying connected with our community during difficult times.",
    image: padThai.src,
  },
  {
    year: "2024",
    title: "Looking Forward",
    description: "Continuing our journey of excellence, innovation, and authentic Thai hospitality as we grow and serve our community.",
    image: greenCurry.src,
  },
];

// Branch timeline for our three locations
const branchesData = [
  {
    year: "2019",
    title: "First Branch - Dhanmondi",
    location: "Dhanmondi, Dhaka",
    description: "Our flagship location opened its doors, bringing authentic Thai cuisine to the heart of Dhanmondi. With traditional recipes and warm hospitality, we quickly became a beloved neighborhood spot.",
    image: restaurantInterior.src,
  },
  {
    year: "2021",
    title: "Second Branch - Gulshan",
    location: "Gulshan, Dhaka",
    description: "Expanding our family, we opened our second location in the vibrant Gulshan district. This branch features an expanded menu and a modern dining space while maintaining our commitment to authentic flavors.",
    image: padThai.src,
  },
  {
    year: "2025",
    title: "Third Branch - Uttara",
    location: "Uttara, Dhaka",
    description: "Our newest location offers a fresh dining experience paired with our signature Thai dishes. This branch represents our growth and dedication to serving more communities with exceptional Thai cuisine.",
    image: greenCurry.src,
  },
];

export default function About() {
  const journeyRef = useRef(null);
  const journeyInView = useInView(journeyRef, { once: true, margin: "-100px" });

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
            <h1 className="font-headline text-5xl md:text-7xl font-bold text-foreground mb-4 uppercase tracking-tight">
              Our Story
            </h1>
            <p className="font-cursive text-secondary text-lg tracking-widest italic">
              — Crafted with Care —
            </p>
          </motion.div>

          {/* Video Section */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative max-w-4xl mx-auto rounded-2xl overflow-hidden shadow-lg"
          >
            <Image
              src={restaurantInterior}
              alt="Khao San restaurant interior"
              className="w-full h-[50vh] object-cover"
            />
            {/* Overlay */}
            <div className="absolute inset-0 bg-foreground/30" />
            {/* Play Button & Text */}
            <div className="absolute inset-0 flex items-center justify-center gap-4">
              <span className="font-headline text-2xl md:text-4xl font-bold text-background uppercase tracking-wider">
                Our
              </span>
              <button className="w-16 h-16 md:w-20 md:h-20 rounded-full bg-background flex items-center justify-center hover:scale-110 transition-transform shadow-lg">
                <Play className="w-6 h-6 md:w-8 md:h-8 text-foreground ml-1" fill="currentColor" />
              </button>
              <span className="font-headline text-2xl md:text-4xl font-bold text-background uppercase tracking-wider">
                Story
              </span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Branches Timeline Section */}
      <section className="pt-24 pb-16 bg-background">
        <div className="container mx-auto px-4 mb-12">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <h2 className="font-headline text-4xl md:text-6xl font-bold text-foreground mb-4 uppercase tracking-tight">
              Our Branches
            </h2>
            <p className="font-cursive text-secondary text-lg tracking-widest italic">
              — Growing Together —
            </p>
          </motion.div>
        </div>
        <BranchesTimeline branches={branchesData} />
      </section>
    </div>
  );
}
