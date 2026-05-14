import React from "react";
import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";

const WHATSAPP_URL = "https://wa.me/971554889405?text=Hello%2C%20I%20would%20like%20to%20know%20more%20about%20your%20services.";

const brands = [
  "Rolls Royce",
  "Ferrari",
  "Lamborghini",
  "Bentley",
  "Porsche",
  "BMW",
  "Mercedes AMG",
  "Range Rover",
  "Maserati",
  "Aston Martin",
  "McLaren",
  "Jaguar",
  "Audi RS",
];

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src="/images/hero-bmw-m4.webp"
          alt="Luxury supercar in premium workshop"
          className="w-full h-full object-cover"
          fetchPriority="high"
          decoding="async"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/60 to-background" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 text-center pt-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          {/* Brand Marquee */}
          <div className="relative overflow-hidden mb-8 md:mb-10">
            <div className="pointer-events-none absolute inset-y-0 left-0 w-14 bg-gradient-to-r from-background to-transparent z-10" />
            <div className="pointer-events-none absolute inset-y-0 right-0 w-14 bg-gradient-to-l from-background to-transparent z-10" />
            <div className="hero-brand-rail flex w-max gap-6 md:gap-10">
              {[...brands, ...brands].map((brand, index) => (
                <span
                  key={`${brand}-${index}`}
                  className="text-xs md:text-sm font-inter font-semibold tracking-[0.28em] uppercase text-primary/75 whitespace-nowrap"
                >
                  {brand}
                </span>
              ))}
            </div>
          </div>

          <div className="mb-5 md:mb-6">
            <span className="inline-flex items-center rounded-full border border-primary/25 bg-background/50 px-5 py-2 text-xs md:text-sm font-inter font-semibold uppercase tracking-[0.2em] text-primary">
              Trusted for luxury diagnostics, engine work, and precision repairs
            </span>
          </div>

          {/* Headline */}
          <h1 className="font-syne font-extrabold text-4xl sm:text-5xl md:text-6xl lg:text-7xl leading-tight tracking-tight">
            <span className="text-foreground">Luxury Car Repair</span>
            <br />
            <span className="text-primary">&amp; Maintenance</span>
            <br />
            <span className="text-foreground">in Dubai</span>
          </h1>

          {/* Subheading */}
          <p className="mt-6 md:mt-8 text-lg md:text-xl font-inter text-muted-foreground max-w-xl mx-auto leading-relaxed">
            Handled by specialists. Done the right way.
          </p>

          {/* CTA */}
          <motion.a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-shimmer inline-flex items-center gap-3 mt-10 md:mt-12 px-8 md:px-10 py-4 md:py-5 rounded-full text-base md:text-lg font-semibold text-primary-foreground tracking-wide uppercase"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
          >
            <MessageCircle className="w-5 h-5" />
            WhatsApp Now
          </motion.a>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          className="mt-16 md:mt-24"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        >
          <div className="w-px h-12 bg-gradient-to-b from-primary/60 to-transparent mx-auto" />
        </motion.div>
      </div>
    </section>
  );
}
