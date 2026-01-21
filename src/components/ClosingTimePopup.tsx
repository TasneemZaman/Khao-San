"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Clock } from "lucide-react";

interface ClosingTimePopupProps {
  delay?: number;
}

export function ClosingTimePopup({ delay = 500 }: ClosingTimePopupProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [closingInfo, setClosingInfo] = useState({ closingTime: "", isOpen: true, message: "" });

  useEffect(() => {
    // Calculate closing time based on current day and time
    const now = new Date();
    const day = now.getDay(); // 0 = Sunday, 1 = Monday, etc.
    const hours = now.getHours();
    const minutes = now.getMinutes();
    const currentTime = hours * 60 + minutes; // Convert to minutes for comparison

    // Operating hours (in 24-hour format)
    // Mon - Thu: 11AM - 10PM
    // Fri - Sun: 11AM - 11PM
    const openingTime = 11 * 60; // 11:00 AM in minutes
    const closingTimeMTh = 22 * 60; // 10:00 PM in minutes
    const closingTimeFSS = 23 * 60; // 11:00 PM in minutes

    let closingTime: string;
    let closingMinutes: number;
    let isCurrentlyOpen: boolean;
    let message: string;

    // Determine closing time based on day
    if (day >= 1 && day <= 4) {
      // Monday to Thursday
      closingTime = "10:00 PM";
      closingMinutes = closingTimeMTh;
    } else {
      // Friday, Saturday, Sunday
      closingTime = "11:00 PM";
      closingMinutes = closingTimeFSS;
    }

    // Check if currently open
    if (currentTime < openingTime) {
      isCurrentlyOpen = false;
      message = "We're currently closed. We open at 11:00 AM today.";
    } else if (currentTime >= closingMinutes) {
      isCurrentlyOpen = false;
      message = "We're currently closed. See you tomorrow at 11:00 AM!";
    } else {
      isCurrentlyOpen = true;
      const minutesUntilClose = closingMinutes - currentTime;
      const hoursLeft = Math.floor(minutesUntilClose / 60);
      const minsLeft = minutesUntilClose % 60;
      
      if (minutesUntilClose <= 60) {
        message = `Closing soon! Only ${minutesUntilClose} minutes left to order.`;
      } else if (hoursLeft === 1) {
        message = `We close at ${closingTime} today. About ${hoursLeft} hour ${minsLeft > 0 ? `and ${minsLeft} minutes` : ""} left.`;
      } else {
        message = `We close at ${closingTime} today. Plenty of time to enjoy our dishes!`;
      }
    }

    setClosingInfo({ closingTime, isOpen: isCurrentlyOpen, message });

    // Show popup after delay
    const timer = setTimeout(() => {
      setIsOpen(true);
    }, delay);

    // Auto-hide after 5 seconds
    const hideTimer = setTimeout(() => {
      setIsOpen(false);
    }, delay + 5000);

    return () => {
      clearTimeout(timer);
      clearTimeout(hideTimer);
    };
  }, [delay]);

  const handleClose = () => {
    setIsOpen(false);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: -20, x: "-50%" }}
          animate={{ opacity: 1, y: 0, x: "-50%" }}
          exit={{ opacity: 0, y: -20, x: "-50%" }}
          transition={{ duration: 0.3, ease: "easeOut" }}
          className="fixed top-24 left-1/2 z-[100] w-[90%] max-w-md"
        >
          <div className={`relative rounded-xl shadow-2xl overflow-hidden ${
            closingInfo.isOpen 
              ? "bg-green-900/95 border border-green-700" 
              : "bg-red-900/95 border border-red-700"
          } backdrop-blur-md`}>
            {/* Close Button */}
            <button
              onClick={handleClose}
              className="absolute top-2 right-2 p-1.5 rounded-full hover:bg-white/10 text-white/80 hover:text-white transition-colors"
              aria-label="Close"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="p-4 flex items-center gap-4">
              {/* Icon */}
              <div className={`flex-shrink-0 w-12 h-12 rounded-full flex items-center justify-center ${
                closingInfo.isOpen ? "bg-green-500/30" : "bg-red-500/30"
              }`}>
                <Clock className={`w-6 h-6 ${closingInfo.isOpen ? "text-green-400" : "text-red-400"}`} />
              </div>

              {/* Content */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <span className={`inline-block w-2 h-2 rounded-full ${
                    closingInfo.isOpen ? "bg-green-400 animate-pulse" : "bg-red-400"
                  }`} />
                  <span className="font-headline text-sm font-semibold text-white">
                    {closingInfo.isOpen ? "We're Open" : "Currently Closed"}
                  </span>
                </div>
                <p className="font-body text-sm text-white/90">
                  {closingInfo.message}
                </p>
              </div>
            </div>

            {/* Progress bar for auto-dismiss */}
            <motion.div
              initial={{ scaleX: 1 }}
              animate={{ scaleX: 0 }}
              transition={{ duration: 5, ease: "linear" }}
              className={`h-1 origin-left ${closingInfo.isOpen ? "bg-green-500" : "bg-red-500"}`}
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
