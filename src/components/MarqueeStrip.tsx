"use client";

import { motion } from "framer-motion";

const words = [
  "Espresso",
  "Cappuccino",
  "Latte",
  "Macchiato",
  "Americano",
  "Mocha",
  "Affogato",
  "Cold Brew",
  "Pour Over",
  "Flat White",
];

export default function MarqueeStrip() {
  return (
    <div className="bg-accent-gold py-4 overflow-hidden relative">
      <div className="absolute inset-y-0 left-0 w-20 bg-gradient-to-r from-accent-gold to-transparent z-10" />
      <div className="absolute inset-y-0 right-0 w-20 bg-gradient-to-l from-accent-gold to-transparent z-10" />

      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="flex whitespace-nowrap"
      >
        <div className="animate-marquee flex items-center">
          {[...words, ...words].map((word, i) => (
            <span key={i} className="flex items-center mx-6">
              <span className="font-heading text-white/90 text-lg md:text-xl font-semibold tracking-wider">
                {word}
              </span>
              <span className="ml-6 text-white/40 text-xs">&#9670;</span>
            </span>
          ))}
        </div>
        <div className="animate-marquee flex items-center" aria-hidden>
          {[...words, ...words].map((word, i) => (
            <span key={i} className="flex items-center mx-6">
              <span className="font-heading text-white/90 text-lg md:text-xl font-semibold tracking-wider">
                {word}
              </span>
              <span className="ml-6 text-white/40 text-xs">&#9670;</span>
            </span>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
