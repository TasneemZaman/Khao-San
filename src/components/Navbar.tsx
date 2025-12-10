import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { Link } from "react-router-dom";

export function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <motion.header
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="fixed top-0 left-0 right-0 z-50 bg-background py-6"
    >
      <div className="container mx-auto px-6 md:px-12 flex items-center justify-between">
        {/* Left Navigation */}
        <nav className="hidden md:flex items-center gap-8">
          <Link
            to="/menu"
            className="font-body text-foreground hover:text-muted-foreground transition-colors text-sm uppercase tracking-wider"
          >
            Menu
          </Link>
          <Link
            to="/#location"
            className="font-body text-foreground hover:text-muted-foreground transition-colors text-sm uppercase tracking-wider"
          >
            Visit
          </Link>
        </nav>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="md:hidden text-foreground p-2"
          aria-label="Toggle menu"
        >
          {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>

        {/* Right Navigation */}
        <nav className="hidden md:flex items-center gap-8">
          <Link
            to="/about"
            className="font-body text-foreground hover:text-muted-foreground transition-colors text-sm uppercase tracking-wider"
          >
            About
          </Link>
          <a
            href="tel:+8801234567890"
            className="font-body text-foreground hover:text-muted-foreground transition-colors text-sm uppercase tracking-wider"
          >
            Contact
          </a>
        </nav>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-background border-t border-border"
          >
            <nav className="container mx-auto px-6 py-6 flex flex-col gap-4">
              <Link
                to="/menu"
                onClick={() => setIsMobileMenuOpen(false)}
                className="font-body text-foreground hover:text-muted-foreground transition-colors py-2 text-lg uppercase tracking-wider"
              >
                Menu
              </Link>
              <Link
                to="/#location"
                onClick={() => setIsMobileMenuOpen(false)}
                className="font-body text-foreground hover:text-muted-foreground transition-colors py-2 text-lg uppercase tracking-wider"
              >
                Visit
              </Link>
              <Link
                to="/about"
                onClick={() => setIsMobileMenuOpen(false)}
                className="font-body text-foreground hover:text-muted-foreground transition-colors py-2 text-lg uppercase tracking-wider"
              >
                About
              </Link>
              <a
                href="tel:+8801234567890"
                onClick={() => setIsMobileMenuOpen(false)}
                className="font-body text-foreground hover:text-muted-foreground transition-colors py-2 text-lg uppercase tracking-wider"
              >
                Contact
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
