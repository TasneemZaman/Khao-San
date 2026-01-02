"use client";

import { Facebook, Instagram, Twitter } from "lucide-react";
import Image from "next/image";

const socialLinks = [
  { icon: Facebook, href: "#", label: "Facebook" },
  { icon: Instagram, href: "#", label: "Instagram" },
  { icon: Twitter, href: "#", label: "Twitter" },
];

const footerLinks = [
  {
    title: "Quick Links",
    links: ["Home", "About Us", "Menu", "Reservations"],
  },
  {
    title: "Information",
    links: ["Contact", "Hours", "Private Events", "Careers"],
  },
];

export function Footer() {
  return (
    <footer 
      className="relative text-foreground py-16 overflow-hidden"
      style={{
        backgroundImage: "url('/paper-texture.png')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat"
      }}
    >
      <div className="container mx-auto px-4 relative z-10">
        <div className="grid md:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="md:col-span-2">
            <Image 
              src="/fonts/Khao San Logo.png" 
              alt="Khao San Logo" 
              width={150} 
              height={75}
              className="h-16 w-auto mb-4"
            />
            <p className="font-body text-foreground/80 mb-6 max-w-md">
              Bringing the authentic flavors of Thailand to the heart of Dhaka. 
              Experience traditional Thai cuisine crafted with passion and served with warmth.
            </p>
            {/* Social Links */}
            <div className="flex gap-4">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center hover:bg-primary transition-colors group"
                >
                  <social.icon className="w-5 h-5 text-primary group-hover:text-primary-foreground transition-colors" />
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          {footerLinks.map((section) => (
            <div key={section.title}>
              <h4 className="font-alt-headline text-lg font-semibold text-foreground mb-4">
                {section.title}
              </h4>
              <ul className="space-y-2">
                {section.links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="font-body text-foreground/70 hover:text-primary transition-colors"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-foreground/10 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="font-body text-foreground/60 text-sm">
            © 2024 Khao San. All rights reserved.
          </p>
          <p className="font-body text-foreground/60 text-sm">
            Authentic Thai Cuisine in Dhaka, Bangladesh
          </p>
        </div>
      </div>
    </footer>
  );
}
