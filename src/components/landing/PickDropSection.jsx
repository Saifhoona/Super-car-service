import React from "react";
import { motion } from "framer-motion";
import { Truck, MessageCircle } from "lucide-react";

const WHATSAPP_URL = "https://wa.me/971554889405?text=Hello%2C%20I%20would%20like%20to%20book%20a%20pick%20%26%20drop%20service.";

export default function PickDropSection() {
  return (
    <section className="content-auto py-24 md:py-32 bg-secondary/20 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6 }}
          >
            <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mb-8">
              <Truck className="w-7 h-7 text-primary" />
            </div>

            <span className="text-xs font-inter font-medium tracking-[0.3em] uppercase text-primary mb-4 block">
              Convenience
            </span>

            <h2 className="font-syne font-extrabold text-3xl md:text-4xl text-foreground leading-tight mb-6">
              Pick & Drop
              <br />
              <span className="text-primary">Across Dubai</span>
            </h2>

            <p className="text-base md:text-lg text-muted-foreground font-inter leading-relaxed mb-8 max-w-md">
              Don't have time to bring your car in? No problem. We'll pick it up
              from your location and deliver it back once the job is done.
              Hassle-free, reliable, and safe.
            </p>

            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-primary font-semibold text-sm uppercase tracking-wide hover:gap-3 transition-all duration-300"
            >
              <MessageCircle className="w-4 h-4" />
              Schedule a Pickup
            </a>
          </motion.div>

          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="relative rounded-2xl overflow-hidden"
          >
            <img
              src="/images/Recoveryservice.webp"
              alt="Luxury car pick and drop service in Dubai"
              className="w-full h-full object-cover aspect-video rounded-2xl"
              loading="lazy"
              decoding="async"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-background/30 to-transparent rounded-2xl" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
