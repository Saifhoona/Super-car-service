import React, { useState } from "react";
import { motion } from "framer-motion";
import { Plus, Minus } from "lucide-react";

const faqs = [
  {
    question: "My car has a warning light but still drives. Should I wait?",
    answer:
      "It is better to check it early. Many expensive repairs start as small faults, and a quick diagnostic scan can tell us whether it is safe to drive or needs attention now.",
  },
  {
    question: "Can you inspect a used supercar before I buy it?",
    answer:
      "Yes. Our pre-purchase inspection checks the engine, gearbox, brakes, suspension, electronics, body condition, leaks, and previous repair signs so you know what you are buying.",
  },
  {
    question: "Do you only work on supercars?",
    answer:
      "We specialize in premium, luxury, and performance cars, but we also handle many modern European and high-end vehicles that need proper diagnosis and careful repair.",
  },
  {
    question: "How do I know if my gearbox needs repair?",
    answer:
      "Common signs are rough shifting, delayed gear changes, slipping, vibration, warning lights, or unusual noise. We diagnose the issue first before recommending repair or overhaul.",
  },
  {
    question: "Can you pick up my car if it cannot be driven?",
    answer:
      "Yes. We can arrange safe pick and drop support across Dubai, including recovery service when the car should not be driven.",
  },
  {
    question: "Will you explain the problem before starting work?",
    answer:
      "Yes. We explain the fault in simple language, share the recommended repair, and confirm the scope before moving ahead.",
  },
  {
    question: "Do you handle PPF, wrapping, and ceramic coating?",
    answer:
      "Yes. We offer paint protection film, car wrapping, and ceramic coating to protect the finish, refresh the look, and make the car easier to maintain.",
  },
  {
    question: "What if my AC is cooling weakly in Dubai heat?",
    answer:
      "We check gas level, leaks, compressor performance, filters, vents, and cooling pressure so we can fix the actual reason, not just refill gas blindly.",
  },
];

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section id="faq" className="content-auto py-24 md:py-32 bg-background border-t border-border">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <span className="text-xs font-inter font-medium tracking-[0.3em] uppercase text-primary mb-4 block">
            Questions Customers Ask
          </span>
          <h2 className="font-syne font-extrabold text-3xl md:text-5xl text-foreground">
            Before You Book
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-8">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;

            return (
              <motion.div
                key={faq.question}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.45, delay: index * 0.04 }}
                className="border-b border-border"
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? -1 : index)}
                  className="w-full min-h-20 py-5 flex items-center justify-between gap-5 text-left"
                  aria-expanded={isOpen}
                >
                  <span className="font-syne font-bold text-base md:text-lg text-foreground leading-snug">
                    {faq.question}
                  </span>
                  <span className="w-10 h-10 flex-shrink-0 rounded-lg bg-primary text-primary-foreground flex items-center justify-center">
                    {isOpen ? <Minus className="w-5 h-5" /> : <Plus className="w-5 h-5" />}
                  </span>
                </button>

                <div
                  className={`grid transition-all duration-300 ease-in-out ${
                    isOpen ? "grid-rows-[1fr] pb-5" : "grid-rows-[0fr]"
                  }`}
                >
                  <p className="overflow-hidden text-sm md:text-base text-muted-foreground font-inter leading-relaxed pr-14">
                    {faq.answer}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
