import React from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Clock,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";

const WHATSAPP_URL = "https://wa.me/971554889405?text=Hello%2C%20I%20would%20like%20to%20book%20a%20service.";
const PHONE_NUMBER = "+971 55 488 9405";
const EMAIL = "info@supercarservicedubai.com";
const MAPS_URL = "https://maps.app.goo.gl/LG9TdJiDJmn1BhxE9";
const ADDRESS = "18th St - Al Quoz Ind. First - Al Quoz - Dubai";
const MAP_EMBED_URL =
  "https://www.google.com/maps?q=Station%20One%20Autos%2018th%20St%20Al%20Quoz%20Industrial%20Area%201%20Dubai&output=embed";

const usefulLinks = [
  { label: "Diagnostics", href: "#services" },
  { label: "Pre Purchase Inspection", href: "#services" },
  { label: "Engine Repair", href: "#services" },
  { label: "Gearbox Overhaul", href: "#services" },
  { label: "PPF & Ceramic Coating", href: "#services" },
  { label: "Pick & Drop", href: "#contact" },
];

export default function ContactFooter() {
  return (
    <footer id="contact" className="relative bg-background overflow-hidden">
      <div className="py-20 md:py-24 border-t border-border">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6 }}
            className="grid grid-cols-1 lg:grid-cols-[1.1fr_0.85fr_1.25fr] gap-12"
          >
            <div>
              <div className="flex items-center gap-3 mb-6">
                <span className="font-syne font-extrabold text-xl text-primary tracking-tight">
                  SUPERCAR SERVICE
                </span>
                <span className="text-muted-foreground text-xs tracking-widest uppercase">
                  Dubai
                </span>
              </div>

              <p className="text-muted-foreground font-inter leading-relaxed max-w-md mb-8">
                Premium car repair, diagnostics, engine work, gearbox overhauls,
                detailing, and safe pickup support for luxury and performance cars
                in Dubai.
              </p>

              <div className="flex flex-col sm:flex-row gap-3">
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-shimmer inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full text-sm font-semibold text-primary-foreground tracking-wide uppercase"
                >
                  <MessageCircle className="w-4 h-4" />
                  WhatsApp
                </a>
                <a
                  href={`tel:${PHONE_NUMBER.replace(/\s/g, "")}`}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full text-sm font-semibold text-foreground border border-border hover:border-primary/50 transition-colors tracking-wide uppercase"
                >
                  <Phone className="w-4 h-4 text-primary" />
                  Call Us
                </a>
              </div>
            </div>

            <div>
              <h3 className="font-syne font-bold text-xl text-foreground mb-3">
                Useful Links
              </h3>
              <div className="w-10 h-1 bg-primary mb-6" />
              <ul className="space-y-4">
                {usefulLinks.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="group inline-flex items-center gap-3 text-sm font-inter font-semibold uppercase tracking-[0.12em] text-muted-foreground hover:text-foreground transition-colors"
                    >
                      <span className="w-7 h-7 rounded-full bg-primary/10 text-primary flex items-center justify-center group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                        <ArrowRight className="w-4 h-4" />
                      </span>
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-syne font-bold text-xl text-foreground mb-3">
                Contact Us
              </h3>
              <div className="w-10 h-1 bg-primary mb-6" />

              <div className="space-y-4 mb-6">
                <a
                  href={MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-3 text-muted-foreground hover:text-foreground transition-colors"
                >
                  <MapPin className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                  <span className="font-inter leading-relaxed">{ADDRESS}</span>
                </a>
                <a
                  href={`tel:${PHONE_NUMBER.replace(/\s/g, "")}`}
                  className="flex items-center gap-3 text-muted-foreground hover:text-foreground transition-colors"
                >
                  <Phone className="w-5 h-5 text-primary flex-shrink-0" />
                  <span className="font-inter">{PHONE_NUMBER}</span>
                </a>
                <a
                  href={`mailto:${EMAIL}`}
                  className="flex items-center gap-3 text-muted-foreground hover:text-foreground transition-colors"
                >
                  <Mail className="w-5 h-5 text-primary flex-shrink-0" />
                  <span className="font-inter">{EMAIL}</span>
                </a>
                <div className="flex items-center gap-3 text-muted-foreground">
                  <Clock className="w-5 h-5 text-primary flex-shrink-0" />
                  <span className="font-inter">Open daily by appointment</span>
                </div>
              </div>

              <a
                href={MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group block overflow-hidden rounded-lg border border-border bg-secondary/20"
              >
                <div className="relative h-48">
                  <iframe
                    title="Station One Autos location map"
                    src={MAP_EMBED_URL}
                    className="w-full h-full grayscale group-hover:grayscale-0 transition-all duration-500"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                  <div className="absolute top-3 left-3 inline-flex items-center gap-2 rounded-full bg-background/90 px-4 py-2 text-xs font-inter font-semibold text-foreground shadow-lg">
                    Open in Google Maps
                    <ExternalLink className="w-3.5 h-3.5 text-primary" />
                  </div>
                </div>
              </a>
            </div>
          </motion.div>
        </div>
      </div>

      <div className="border-t border-border py-7">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-muted-foreground font-inter">
            © {new Date().getFullYear()} Supercar Service Dubai. All rights reserved.
          </p>
          <a
            href={MAPS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-xs text-muted-foreground hover:text-foreground transition-colors font-inter uppercase tracking-wide"
          >
            <MapPin className="w-4 h-4 text-primary" />
            Find us in Al Quoz
          </a>
        </div>
      </div>
    </footer>
  );
}
