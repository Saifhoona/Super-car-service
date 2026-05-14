import React from "react";
import { motion } from "framer-motion";

const brandLogoColor = "D8BF7A";

const logoUrl = (slug) => `https://cdn.simpleicons.org/${slug}/${brandLogoColor}`;

const brands = [
  { name: "Rolls Royce", mark: "RR", logo: logoUrl("rollsroyce") },
  { name: "Bentley", mark: "B", logo: logoUrl("bentley") },
  { name: "Ferrari", mark: "F", logo: logoUrl("ferrari") },
  { name: "Lamborghini", mark: "L", logo: logoUrl("lamborghini") },
  { name: "Porsche", mark: "P", logo: logoUrl("porsche") },
  { name: "McLaren", mark: "M", logo: logoUrl("mclaren") },
  { name: "Aston Martin", mark: "AM", logo: logoUrl("astonmartin") },
  { name: "Maserati", mark: "M", logo: logoUrl("maserati") },
  { name: "Mercedes AMG", mark: "AMG", logo: "/images/amg-logo-gold.png" },
  { name: "BMW M", mark: "BMW", logo: logoUrl("bmw") },
  { name: "Audi RS", mark: "AR", logo: logoUrl("audi") },
  { name: "Range Rover", mark: "LR", logo: "/images/range-rover-logo-gold.png" },
  { name: "Jaguar", mark: "J", logo: "/images/jaguar-leaper-logo.png" },
  { name: "Lexus", mark: "L", logo: "/images/lexus-logo-gold.png" },
  { name: "Cadillac", mark: "C", logo: logoUrl("cadillac") },
  { name: "Brabus", mark: "B", logo: "/images/brabus-logo-gold.png" },
  { name: "Bugatti", mark: "B", logo: logoUrl("bugatti") },
  { name: "Corvette", mark: "C", logo: "/images/corvette-logo-gold.png" },
  { name: "Ford", mark: "F", logo: logoUrl("ford") },
  { name: "Lotus", mark: "L", logo: "/images/lotus-logo-gold.png" },
  { name: "GMC", mark: "GMC", logo: "/images/gmc-logo-gold.png" },
  { name: "Jeep", mark: "J", logo: logoUrl("jeep") },
  { name: "Mini Cooper", mark: "MINI", logo: logoUrl("mini") },
  { name: "Volkswagen", mark: "VW", logo: logoUrl("volkswagen") },
  { name: "Volvo", mark: "V", logo: logoUrl("volvo") },
  { name: "Toyota", mark: "T", logo: logoUrl("toyota") },
  { name: "Nissan", mark: "N", logo: logoUrl("nissan") },
  { name: "Infiniti", mark: "I", logo: logoUrl("infiniti") },
  { name: "Genesis", mark: "GEN", logo: "/images/genesis-wing-logo.svg" },
];

export default function BrandsSection() {
  return (
    <section className="content-auto py-20 md:py-28 bg-secondary/20 border-y border-border">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="text-xs font-inter font-medium tracking-[0.3em] uppercase text-primary mb-4 block">
            Brands We Work On
          </span>
          <h2 className="font-syne font-extrabold text-3xl md:text-5xl text-foreground mb-5">
            Specialized In Luxury & Performance Cars
          </h2>
          <p className="text-base md:text-lg text-muted-foreground font-inter max-w-3xl mx-auto leading-relaxed">
            From daily-driven premium cars to high-performance machines, your vehicle is handled with the right diagnostics, tools, and repair approach.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3 md:gap-4">
          {brands.map((brand, index) => (
            <motion.div
              key={brand.name}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.35, delay: index * 0.025 }}
              className="group min-h-32 rounded-lg border border-border bg-background/70 hover:border-primary/50 hover:bg-background transition-all duration-300 flex flex-col items-center justify-center text-center px-3"
            >
              <div className="h-14 w-24 flex items-center justify-center">
                <img
                  src={brand.logo}
                  alt={`${brand.name} logo`}
                  loading="lazy"
                  className="max-h-14 max-w-24 object-contain opacity-90 group-hover:opacity-100 transition-opacity"
                  onError={(event) => {
                    event.currentTarget.replaceWith(document.createTextNode(brand.name));
                  }}
                />
              </div>
              <span className="mt-2 text-xs md:text-sm font-inter font-semibold text-foreground leading-tight">
                {brand.name}
              </span>
            </motion.div>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-10 text-center font-syne font-bold text-lg md:text-2xl text-foreground"
        >
          Premium cars need precise hands. That is where we come in.
        </motion.p>
      </div>
    </section>
  );
}
