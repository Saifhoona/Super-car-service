import React from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const WHATSAPP_URL = "https://wa.me/971554889405?text=Hello%2C%20I%20would%20like%20to%20know%20more%20about%20your%20services.";

const projects = [
  {
    title: "Jaguar XF Engine Issue Repair",
    description:
      "This Jaguar XF came in with an engine issue. We diagnosed the fault, removed the engine assembly, repaired the affected parts, checked the related systems, and refitted everything carefully so the car could return to smooth, reliable running.",
    images: [
      "/images/jaguar-xf-engine-repair-01.webp",
      "/images/jaguar-xf-engine-repair-02.webp",
      "/images/jaguar-xf-engine-repair-03.webp",
    ],
  },
  {
    title: "Range Rover Complete Engine Overhaul",
    description:
      "This Range Rover came in with serious engine issues. We opened the engine, inspected the internal parts, replaced the damaged components, rebuilt the engine carefully, and checked the related systems so the vehicle could return to strong, reliable performance.",
    images: [
      "/images/range-rover-engine-overhaul-01.webp",
      "/images/range-rover-engine-overhaul-02.webp",
      "/images/range-rover-engine-overhaul-03.webp",
    ],
    labels: [
      "Engine Opened",
      "Overhaul In Progress",
      "Internal Inspection",
    ],
  },
  {
    title: "BMW Major Accident Repair & Full Refinish",
    description:
      "This BMW came in after a major front-side accident with visible body damage, panel misalignment, and paint damage. We restored the damaged area, prepared and painted the panels, aligned the body lines, refinished the exterior, and detailed the car so it left looking clean, sharp, and road-ready again.",
    images: [
      "/images/bmw-accident-repair-before-01.webp",
      "/images/bmw-accident-repair-work-01.webp",
      "/images/bmw-accident-repair-ready-01.webp",
    ],
    labels: [
      "Accident Damage",
      "Paint Booth",
      "Final Delivery",
    ],
  },
];

export default function FeaturedWork() {
  return (
    <section id="work" className="content-auto py-24 md:py-32 bg-secondary/20">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-xs font-inter font-medium tracking-[0.3em] uppercase text-primary mb-4 block">
            Our Work
          </span>
          <h2 className="font-syne font-extrabold text-3xl md:text-5xl text-foreground">
            Featured Projects
          </h2>
        </motion.div>

        <div className="space-y-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="group relative overflow-hidden rounded-2xl border border-border"
            >
              {/* Image */}
              <div className="h-[520px] md:h-[360px] lg:h-[420px] overflow-hidden bg-background">
                {project.images ? (
                  <div
                    className={`grid h-full ${
                      project.images.length === 4
                        ? "grid-cols-2 grid-rows-2"
                        : project.images.length > 3
                        ? "grid-cols-2 grid-rows-3 md:grid-cols-3 md:grid-rows-2"
                        : "grid-cols-1 grid-rows-3 md:grid-cols-3 md:grid-rows-1"
                    }`}
                  >
                    {project.images.map((image, imageIndex) => (
                      <div key={image} className="relative overflow-hidden">
                        <img
                          src={image}
                          alt={`${project.title} photo ${imageIndex + 1}`}
                          className="w-full h-full object-contain group-hover:scale-[1.02] transition-transform duration-700"
                          loading="lazy"
                          decoding="async"
                        />
                        {project.labels?.[imageIndex] ? (
                          <span className="absolute left-3 top-3 rounded-full bg-background/85 px-3 py-1 text-[10px] md:text-xs font-inter font-semibold uppercase tracking-wide text-primary">
                            {project.labels[imageIndex]}
                          </span>
                        ) : null}
                      </div>
                    ))}
                  </div>
                ) : (
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    loading="lazy"
                    decoding="async"
                  />
                )}
              </div>

              {/* Content */}
              <div className="p-5 md:p-7 bg-background">
                <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
                  <div>
                    <h3 className="font-syne font-bold text-xl md:text-2xl text-foreground mb-2">
                      {project.title}
                    </h3>
                    <p className="text-sm md:text-base text-muted-foreground font-inter max-w-lg">
                      {project.description}
                    </p>
                  </div>
                  <a
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-primary font-semibold text-sm uppercase tracking-wide hover:gap-3 transition-all duration-300 flex-shrink-0"
                  >
                    Get a Quote <ArrowRight className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
