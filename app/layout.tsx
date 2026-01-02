// import { Inter } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import "./custom-cursor.css";
import { Providers } from "./providers";
import { Navbar } from "@/src/components/Navbar";
import { Footer } from "@/src/components/Footer";

// const inter = Inter({ subsets: ["latin"] });

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <title>Khao San - Bangkok Street Food in Dhaka</title>
        <meta name="description" content="Authentic Thai cuisine in the heart of Dhaka. Visit us in Dhanmondi, Gulshan, or Uttara." />
      </head>
      <body className="font-sans">
        <Providers>
          <Navbar />
          {children}
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
