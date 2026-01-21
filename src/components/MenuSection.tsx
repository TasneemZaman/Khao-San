"use client";

import Link from "next/link";
import { Button } from "@/src/components/ui/button";

export function MenuSection() {
  return (
    <section id="menu" className="py-16 bg-background">
      <div className="container mx-auto px-4 text-center">
        <h2 
          className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4"
          style={{ fontFamily: "'Good Brush', cursive" }}
        >
          Explore Our Menu
        </h2>
        <p className="font-body text-muted-foreground mb-8 max-w-md mx-auto">
          Discover our full selection of authentic Thai dishes, from classic favorites to chef&apos;s specials
        </p>
        <Button variant="default" size="lg" asChild>
          <Link href="/menu">View Full Menu</Link>
        </Button>
      </div>
    </section>
  );
}
