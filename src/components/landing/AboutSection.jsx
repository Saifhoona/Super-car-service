import React from "react";
import { motion } from "framer-motion";

export default function AboutSection() {
  return (
    <section id="about" className="content-auto py-24 md:py-32 bg-secondary/20">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-xs font-inter font-medium tracking-[0.3em] uppercase text-primary mb-6 block">
              About Us
            </span>

            <h2 className="font-syne font-extrabold text-3xl md:text-5xl text-foreground leading-tight mb-8">
              We don't just fix cars.
              <br />
              <span className="text-primary">We preserve legacies.</span>
            </h2>

            <div className="space-y-6 text-base md:text-lg text-muted-foreground font-inter leading-relaxed">
              <p>
                We specialize in working on luxury and performance cars with
                proper diagnosis and correct repair methods. No guesswork, no
                shortcuts.
              </p>
              <p>
                Every car that enters our workshop is treated with the same care
                and precision — whether it's a routine service or a complex
                repair. Our focus is always on quality work and your complete
                satisfaction.
              </p>
            </div>

            {/* Decorative divider */}
            <div className="mt-12 flex items-center justify-center gap-3">
              <div className="w-12 h-px bg-primary/40" />
              <div className="w-2 h-2 rounded-full bg-primary/60" />
              <div className="w-12 h-px bg-primary/40" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
