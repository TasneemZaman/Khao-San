import { Facebook, Instagram, Twitter } from "lucide-react";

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
    <footer className="bg-primary text-primary-foreground py-16">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="md:col-span-2">
            <h3 className="font-display text-3xl font-bold text-secondary mb-4">
              The Thai Way
            </h3>
            <p className="font-body text-primary-foreground/70 mb-6 max-w-md">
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
                  className="w-10 h-10 rounded-full bg-secondary/20 flex items-center justify-center hover:bg-secondary transition-colors group"
                >
                  <social.icon className="w-5 h-5 text-secondary group-hover:text-secondary-foreground transition-colors" />
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          {footerLinks.map((section) => (
            <div key={section.title}>
              <h4 className="font-display text-lg font-semibold text-primary-foreground mb-4">
                {section.title}
              </h4>
              <ul className="space-y-2">
                {section.links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="font-body text-primary-foreground/60 hover:text-secondary transition-colors"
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
        <div className="border-t border-primary-foreground/10 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="font-body text-primary-foreground/50 text-sm">
            © 2024 The Thai Way. All rights reserved.
          </p>
          <p className="font-body text-primary-foreground/50 text-sm">
            Authentic Thai Cuisine in Dhaka, Bangladesh
          </p>
        </div>
      </div>
    </footer>
  );
}
