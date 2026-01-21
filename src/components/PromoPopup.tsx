"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import Image from "next/image";

interface PromoPopupProps {
  // Delay before showing popup (in milliseconds)
  delay?: number;
  // Whether to show only once per session
  showOncePerSession?: boolean;
  // Content configuration
  content?: {
    type: "image" | "text" | "combined";
    image?: string;
    title?: string;
    subtitle?: string;
    description?: string;
    buttonText?: string;
    buttonLink?: string;
  };
}

const defaultContent = {
  type: "combined" as const,
  image: "/placeholder-promo.jpg", // Replace with actual promo image
  title: "Special Offer",
  subtitle: "Limited Time Only",
  description: "Get 20% off on your first order! Use code KHAOSAN20 at checkout.",
  buttonText: "Order Now",
  buttonLink: "/menu",
};

export function PromoPopup({
  delay = 3000,
  showOncePerSession = true,
  content = defaultContent,
}: PromoPopupProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [hasBeenShown, setHasBeenShown] = useState(false);

  useEffect(() => {
    // Check if popup has been shown in this session
    if (showOncePerSession) {
      const shown = sessionStorage.getItem("promoPopupShown");
      if (shown) {
        setHasBeenShown(true);
        return;
      }
    }

    // Show popup after delay
    const timer = setTimeout(() => {
      setIsOpen(true);
      if (showOncePerSession) {
        sessionStorage.setItem("promoPopupShown", "true");
      }
    }, delay);

    return () => clearTimeout(timer);
  }, [delay, showOncePerSession]);

  const handleClose = () => {
    setIsOpen(false);
  };

  const handleBackdropClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      handleClose();
    }
  };

  if (hasBeenShown && showOncePerSession) {
    return null;
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
          onClick={handleBackdropClick}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="relative w-full max-w-md md:max-w-lg bg-background rounded-2xl overflow-hidden shadow-2xl"
          >
            {/* Close Button */}
            <button
              onClick={handleClose}
              className="absolute top-3 right-3 z-10 p-2 rounded-full bg-black/50 hover:bg-black/70 text-white transition-colors"
              aria-label="Close popup"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Image Section */}
            {content.image && (content.type === "image" || content.type === "combined") && (
              <div className="relative w-full aspect-[4/3] bg-muted">
                <Image
                  src={content.image}
                  alt={content.title || "Promotion"}
                  fill
                  className="object-cover"
                  priority
                />
                {/* Gradient overlay for combined type */}
                {content.type === "combined" && (
                  <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
                )}
              </div>
            )}

            {/* Content Section */}
            {(content.type === "text" || content.type === "combined") && (
              <div className={`p-6 md:p-8 ${content.type === "combined" ? "-mt-12 relative z-10" : ""}`}>
                {content.subtitle && (
                  <p className="font-body text-secondary text-sm uppercase tracking-wider mb-2">
                    {content.subtitle}
                  </p>
                )}
                {content.title && (
                  <h2 className="font-headline text-2xl md:text-3xl font-bold text-foreground mb-3">
                    {content.title}
                  </h2>
                )}
                {content.description && (
                  <p className="font-body text-muted-foreground mb-6">
                    {content.description}
                  </p>
                )}
                {content.buttonText && (
                  <div className="flex gap-3">
                    <a
                      href={content.buttonLink || "#"}
                      onClick={handleClose}
                      className="flex-1 text-center px-6 py-3 bg-secondary hover:bg-secondary/90 text-white font-body font-medium rounded-lg transition-colors"
                    >
                      {content.buttonText}
                    </a>
                    <button
                      onClick={handleClose}
                      className="px-6 py-3 bg-muted hover:bg-muted/80 text-foreground font-body font-medium rounded-lg transition-colors"
                    >
                      Maybe Later
                    </button>
                  </div>
                )}
              </div>
            )}

            {/* Image-only type */}
            {content.type === "image" && (
              <div className="p-4">
                <button
                  onClick={handleClose}
                  className="w-full px-6 py-3 bg-secondary hover:bg-secondary/90 text-white font-body font-medium rounded-lg transition-colors"
                >
                  {content.buttonText || "Learn More"}
                </button>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
