"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Image from "next/image";
import { Instagram, Facebook, Heart, MessageCircle, Share2 } from "lucide-react";

const socialPosts = [
  {
    platform: "instagram",
    image: "/ig-01-640.avif",
    likes: 234,
    comments: 18,
    caption: "Fresh ingredients, authentic flavors 🌶️✨ #KhaoSan #ThaiFood",
  },
  {
    platform: "facebook",
    image: "/ig-01-640.avif",
    likes: 156,
    comments: 12,
    caption: "Join us for an unforgettable dining experience! 🍜",
  },
  {
    platform: "instagram",
    image: "/ig-01-640.avif",
    likes: 289,
    comments: 24,
    caption: "Weekend vibes at Khao San 🥢 #Foodie #Bangkok",
  },
  {
    platform: "facebook",
    image: "/ig-01-640.avif",
    likes: 198,
    comments: 15,
    caption: "Our chef's special of the day! Come taste the magic ✨",
  },
];

export const SocialFeedSection = () => {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  return (
    <section ref={sectionRef} className="relative py-24 md:py-32 bg-background overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-secondary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 bg-secondary/10 px-4 py-2 rounded-full mb-6"
          >
            <Instagram className="w-4 h-4 text-secondary" />
            <span className="text-secondary font-medium tracking-widest uppercase text-xs">
              Follow Us
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-headline text-5xl md:text-6xl lg:text-7xl mb-4"
          >
            <span style={{ color: '#263c6d' }}>On the</span> <span className="text-secondary">Feed</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="font-body text-foreground/80 text-lg md:text-xl max-w-2xl mx-auto"
          >
            See what&apos;s happening at Khao San - follow us for daily specials, events, and behind-the-scenes moments
          </motion.p>
        </div>

        {/* Social Posts Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {socialPosts.map((post, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 * index }}
              className="group relative bg-card rounded-2xl overflow-hidden shadow-soft hover:shadow-elevated transition-all duration-300 hover:-translate-y-2"
            >
              {/* Image Container */}
                <div className="relative aspect-square overflow-hidden">
                <Image
                  src={post.image}
                  alt={`Social media post ${index + 1}`}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                
                {/* Overlay on hover */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="absolute bottom-0 left-0 right-0 p-4">
                  <p className="text-white text-sm font-body mb-3 line-clamp-2">
                    {post.caption}
                  </p>
                  
                  {/* Social Stats */}
                  <div className="flex items-center gap-4 text-white/90">
                    <div className="flex items-center gap-1">
                    <Heart className="w-4 h-4" />
                    <span className="text-xs">{post.likes}</span>
                    </div>
                    <div className="flex items-center gap-1">
                    <MessageCircle className="w-4 h-4" />
                    <span className="text-xs">{post.comments}</span>
                    </div>
                  </div>
                  </div>
                </div>

                {/* Platform Icon Badge */}
                <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm p-2 rounded-full shadow-lg">
                  {post.platform === "instagram" ? (
                  <Instagram className="w-4 h-4 text-pink-600" />
                  ) : (
                  <Facebook style={{ color: "#263c6d" }} className="w-4 h-4" />
                  )}
                </div>
                </div>

              {/* Quick interaction bar (visible on mobile, hover on desktop) */}
              <div className="lg:opacity-0 lg:group-hover:opacity-100 transition-opacity duration-300 p-3 bg-card/95 backdrop-blur-sm">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3 text-foreground/70">
                    <button className="hover:text-secondary transition-colors" aria-label="Like">
                      <Heart className="w-5 h-5" />
                    </button>
                    <button className="hover:text-secondary transition-colors" aria-label="Comment">
                      <MessageCircle className="w-5 h-5" />
                    </button>
                    <button className="hover:text-secondary transition-colors" aria-label="Share">
                      <Share2 className="w-5 h-5" />
                    </button>
                  </div>
                  <span className="text-xs text-foreground/50 font-body">
                    {post.platform === "instagram" ? "@khaosan" : "Khao San"}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="text-center mt-12"
        >
          <div className="flex flex-wrap items-center justify-center gap-4">
            <a
              href="https://instagram.com/khaosan"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white px-6 py-3 rounded-full font-body font-medium hover:shadow-lg hover:scale-105 transition-all duration-300"
            >
              <Instagram className="w-5 h-5" />
              Follow on Instagram
            </a>
            <a
              href="https://facebook.com/khaosan"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-full font-body font-medium hover:shadow-lg hover:scale-105 transition-all duration-300"
            >
              <Facebook className="w-5 h-5" />
              Follow on Facebook
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
