import React from "react";
import { motion } from "framer-motion";
import { Shield, Wrench, Truck, MessageCircle } from "lucide-react";

const highlights = [
  {
    icon: Shield,
    title: "Luxury & Exotic Specialists",
    description: "Experienced with the world's most prestigious marques",
  },
  {
    icon: Wrench,
    title: "Professional Diagnostics",
    description: "Precise fault finding and correct repair methods",
  },
  {
    icon: Truck,
    title: "Pick & Drop Service",
    description: "We collect and deliver your car across Dubai",
  },
  {
    icon: MessageCircle,
    title: "Fast WhatsApp Response",
    description: "Quick replies, honest advice, zero pressure",
  },
];

export default function TrustSection() {
  return (
    <section className="content-auto py-24 md:py-32 bg-background">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {highlights.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group relative p-8 rounded-2xl border border-border bg-secondary/30 hover:border-primary/30 transition-all duration-500"
            >
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors duration-500">
                <item.icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-syne font-bold text-lg text-foreground mb-2">
                {item.title}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed font-inter">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
