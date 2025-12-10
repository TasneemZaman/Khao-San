import { motion } from "framer-motion";

interface PreloaderProps {
  onComplete: () => void;
}

export function Preloader({ onComplete }: PreloaderProps) {
  return (
    <motion.div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-primary"
      initial={{ opacity: 1 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6, ease: "easeInOut" }}
      onAnimationComplete={onComplete}
    >
      {/* Thai Pattern Background */}
      <div className="absolute inset-0 thai-pattern opacity-30" />
      
      {/* Decorative Elements */}
      <motion.div
        className="absolute top-1/4 left-1/4 w-32 h-32 border-2 border-primary-foreground/20 rounded-full"
        initial={{ scale: 0, rotate: 0 }}
        animate={{ scale: 1, rotate: 180 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
      />
      <motion.div
        className="absolute bottom-1/4 right-1/4 w-24 h-24 border-2 border-primary-foreground/20 rounded-full"
        initial={{ scale: 0, rotate: 0 }}
        animate={{ scale: 1, rotate: -180 }}
        transition={{ duration: 1.5, ease: "easeOut", delay: 0.2 }}
      />

      {/* Main Content */}
      <div className="relative z-10 text-center">
        {/* Thai-inspired decorative frame */}
        <motion.div
          className="relative inline-block"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          {/* Corner decorations */}
          <svg
            className="absolute -top-8 -left-8 w-12 h-12 text-primary-foreground/60"
            viewBox="0 0 48 48"
            fill="none"
          >
            <path
              d="M0 48V0h48"
              stroke="currentColor"
              strokeWidth="2"
              fill="none"
            />
            <path
              d="M8 48V8h40"
              stroke="currentColor"
              strokeWidth="1"
              fill="none"
            />
          </svg>
          <svg
            className="absolute -top-8 -right-8 w-12 h-12 text-primary-foreground/60 rotate-90"
            viewBox="0 0 48 48"
            fill="none"
          >
            <path
              d="M0 48V0h48"
              stroke="currentColor"
              strokeWidth="2"
              fill="none"
            />
            <path
              d="M8 48V8h40"
              stroke="currentColor"
              strokeWidth="1"
              fill="none"
            />
          </svg>
          <svg
            className="absolute -bottom-8 -left-8 w-12 h-12 text-primary-foreground/60 -rotate-90"
            viewBox="0 0 48 48"
            fill="none"
          >
            <path
              d="M0 48V0h48"
              stroke="currentColor"
              strokeWidth="2"
              fill="none"
            />
            <path
              d="M8 48V8h40"
              stroke="currentColor"
              strokeWidth="1"
              fill="none"
            />
          </svg>
          <svg
            className="absolute -bottom-8 -right-8 w-12 h-12 text-primary-foreground/60 rotate-180"
            viewBox="0 0 48 48"
            fill="none"
          >
            <path
              d="M0 48V0h48"
              stroke="currentColor"
              strokeWidth="2"
              fill="none"
            />
            <path
              d="M8 48V8h40"
              stroke="currentColor"
              strokeWidth="1"
              fill="none"
            />
          </svg>

          {/* Logo/Icon */}
          <motion.div
            className="mb-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <svg
              className="w-20 h-20 mx-auto text-primary-foreground"
              viewBox="0 0 80 80"
              fill="none"
            >
              {/* Thai temple/lotus inspired icon */}
              <path
                d="M40 10L50 25H30L40 10Z"
                fill="currentColor"
              />
              <path
                d="M40 20L55 40H25L40 20Z"
                fill="currentColor"
                fillOpacity="0.8"
              />
              <path
                d="M40 32L60 55H20L40 32Z"
                fill="currentColor"
                fillOpacity="0.6"
              />
              <rect
                x="25"
                y="55"
                width="30"
                height="8"
                fill="currentColor"
              />
              <rect
                x="20"
                y="63"
                width="40"
                height="4"
                fill="currentColor"
                fillOpacity="0.8"
              />
            </svg>
          </motion.div>

          {/* Restaurant Name */}
          <motion.h1
            className="font-display text-4xl md:text-5xl font-bold text-primary-foreground tracking-wide"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
          >
            THE THAI WAY
          </motion.h1>

          {/* Tagline */}
          <motion.p
            className="font-body text-primary-foreground/70 text-sm uppercase tracking-[0.3em] mt-3"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.7 }}
          >
            Authentic Thai Cuisine
          </motion.p>
        </motion.div>

        {/* Loading indicator */}
        <motion.div
          className="mt-12 flex justify-center gap-2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9 }}
        >
          {[0, 1, 2].map((i) => (
            <motion.div
              key={i}
              className="w-2 h-2 rounded-full bg-primary-foreground/60"
              animate={{
                scale: [1, 1.5, 1],
                opacity: [0.5, 1, 0.5],
              }}
              transition={{
                duration: 1,
                repeat: Infinity,
                delay: i * 0.2,
              }}
            />
          ))}
        </motion.div>
      </div>
    </motion.div>
  );
}
