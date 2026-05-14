import React from "react";
import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";

const WHATSAPP_URL = "https://wa.me/971554889405?text=Hello%2C%20I%20would%20like%20to%20know%20more%20about%20your%20services.";

const services = [
  {
    title: "Full Diagnostics & Fault Finding",
    description: "We plug into your car's system and read exactly what's wrong no guessing. Think of it as a full health check that tells us precisely what needs attention before we touch anything.",
    image: "/images/full-diagnostic.webp",
  },
  {
    title: "Pre Purchase Inspection (PPI)",
    description: "Before you buy, we check the car properly from engine to bodywork, electronics, brakes, and hidden issues. You get a clear picture of its condition, so you can buy with confidence.",
    image: "/images/pre-purchase-inspection.webp",
  },
  {
    title: "Routine Service & Maintenance",
    description: "Regular oil changes, filters, fluids, and checks to keep your car running at its best. Like a scheduled health visit catch small issues before they become expensive ones.",
    image: "/images/routine-service.webp",
  },
  {
    title: "Performance Tuning",
    description: "We recalibrate your engine's software and hardware to unlock its true potential more power, sharper response, and a drive that feels like it was built just for you.",
    image: "/images/PT.webp",
  },
  {
    title: "Interior Restoration",
    description: "From worn leather to faded trims, we bring your cabin back to showroom condition. Every stitch, surface, and detail restored with precision because the inside matters just as much.",
    image: "/images/interior-restoration.webp",
  },
  {
    title: "PPF, Car Wrapping & Ceramic Coating",
    description: "Protect your paint, refresh your look, and keep the car easier to clean. We help guard against small scratches, sun damage, and everyday road wear while keeping the finish sharp.",
    image: "/images/ppf-car-wrapping-foil.webp",
  },
  {
    title: "Denting & Painting Repair",
    description: "From small dents to scraped panels, we repair the damage and match the paint properly. The goal is simple: make the car look clean, smooth, and original again.",
    image: "/images/denting-painting-repair.webp",
  },
  {
    title: "AC Repair & Service",
    description: "If the cabin is not cooling like it should, we check the gas, leaks, filters, compressor, and vents. We bring back strong, clean cooling for Dubai heat.",
    image: "/images/ac-service-machine.webp",
  },
  {
    title: "Brake Service & Repair",
    description: "We inspect, replace, and calibrate your braking system to ensure it performs when it matters most. Safe stopping isn't optional especially in a high-performance vehicle.",
    image: "/images/brake-service.webp",
  },
  {
    title: "Suspension & Mounting Repair",
    description: "If your ride feels bumpy, uneven, or your steering pulls to one side, your suspension needs attention. We restore the smooth, controlled handling your car was designed for.",
    image: "/images/suspension-mounting-repair.webp",
  },
  {
    title: "Tyre Replacement, Balancing & Alignment",
    description: "We fit the right tyres, balance the wheels, and align the car so it drives straight and feels stable. It also helps reduce tyre wear and steering vibration.",
    image: "/images/tyre-balancing-alignment.webp",
  },
  {
    title: "Engine Repair & Overhauling",
    description: "For smoke, overheating, oil leaks, power loss, or major engine trouble, we inspect the problem carefully and repair or rebuild what is needed to restore reliable performance.",
    image: "/images/engine-repair-overhauling.webp",
  },
  {
    title: "Gearbox Repair & Overhauling",
    description: "If gear changes feel rough, delayed, noisy, or slipping, we diagnose the gearbox and repair it properly. Smooth shifting makes the whole car feel right again.",
    image: "/images/gearbox-overhaul.webp",
  },
];

export default function ServicesSection() {
  return (
    <section id="services" className="content-auto py-24 md:py-32 bg-background">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-xs font-inter font-medium tracking-[0.3em] uppercase text-primary mb-4 block">
            What We Do
          </span>
          <h2 className="font-syne font-extrabold text-3xl md:text-5xl text-foreground">
            Our Services
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <motion.a
              key={service.title}
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              className="group relative overflow-hidden rounded-2xl border border-border bg-secondary/20 hover:border-primary/40 transition-all duration-500"
            >
              {/* Image */}
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
                  loading="lazy"
                  decoding="async"
                />
              </div>

              {/* Content */}
              <div className="p-6">
                <div className="flex items-center justify-between mb-0 group-hover:mb-3 transition-all duration-300">
                  <h3 className="font-syne font-bold text-base md:text-lg text-foreground">
                    {service.title}
                  </h3>
                  <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex-shrink-0 ml-3">
                    <MessageCircle className="w-5 h-5 text-primary" />
                  </div>
                </div>
                <p className="text-sm text-muted-foreground font-inter leading-relaxed max-h-0 overflow-hidden group-hover:max-h-24 transition-all duration-500 ease-in-out">
                  {service.description}
                </p>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
