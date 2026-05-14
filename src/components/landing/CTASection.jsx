import React from "react";
import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";

const WHATSAPP_URL = "https://wa.me/971554889405?text=Hello%2C%20I%20would%20like%20to%20know%20more%20about%20your%20services.";

export default function CTASection() {
  return (
    <section className="content-auto py-24 md:py-32 bg-background relative overflow-hidden">
      {/* Decorative glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-primary/5 blur-3xl" />

      <div className="relative max-w-3xl mx-auto px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="font-syne font-extrabold text-3xl md:text-5xl text-foreground leading-tight mb-6">
            Need help with your car?
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground font-inter mb-10">
            We're just one message away.
          </p>

          <motion.a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-shimmer inline-flex items-center gap-3 px-10 py-5 rounded-full text-lg font-semibold text-primary-foreground tracking-wide uppercase"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
          >
            <MessageCircle className="w-6 h-6" />
            Start a Conversation
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
