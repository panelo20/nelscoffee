"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView, useSpring, useMotionValue } from "framer-motion";
import { Coffee, Star, Calendar, GlassWater } from "lucide-react";

const stats = [
  { icon: Coffee, value: 5000, suffix: "+", label: "Cups Served" },
  { icon: Star, value: 4.9, suffix: "", label: "Customer Rating", isDecimal: true },
  { icon: Calendar, value: 2020, suffix: "", label: "Since", isYear: true },
  { icon: GlassWater, value: 12, suffix: "", label: "Signature Drinks" },
];

function AnimatedCounter({
  target,
  isDecimal,
  isYear,
  inView,
}: {
  target: number;
  isDecimal?: boolean;
  isYear?: boolean;
  inView: boolean;
}) {
  const motionValue = useMotionValue(isYear ? 2015 : 0);
  const springValue = useSpring(motionValue, { stiffness: 60, damping: 20, duration: 2500 });
  const [display, setDisplay] = useState(isYear ? "2015" : "0");

  useEffect(() => {
    if (inView) {
      motionValue.set(target);
    }
  }, [inView, target, motionValue]);

  useEffect(() => {
    const unsubscribe = springValue.on("change", (v) => {
      if (isYear) {
        setDisplay(Math.round(v).toString());
      } else if (isDecimal) {
        setDisplay(v.toFixed(1));
      } else {
        setDisplay(Math.round(v).toLocaleString());
      }
    });
    return unsubscribe;
  }, [springValue, isDecimal, isYear]);

  return <span>{display}</span>;
}

export default function Statistics() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="statistics" ref={ref} className="relative py-24 bg-espresso overflow-hidden">
      <div className="absolute inset-0 opacity-[0.02]">
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <radialGradient id="glow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#C89B5C" stopOpacity="0.15" />
              <stop offset="100%" stopColor="transparent" stopOpacity="0" />
            </radialGradient>
          </defs>
          <ellipse cx="50%" cy="50%" rx="40%" ry="60%" fill="url(#glow)" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-4">
          {stats.map((stat, i) => {
            const Icon = stat.icon;
            const isLast = i === stats.length - 1;
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.15, ease: [0.16, 1, 0.3, 1] }}
                className={`text-center relative group ${
                  !isLast ? "md:border-r md:border-cream/10" : ""
                }`}
              >
                <motion.div
                  whileInView={{ rotate: [0, -10, 10, 0], scale: [0.5, 1.2, 1] }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: i * 0.15 + 0.3 }}
                >
                  <Icon className="w-8 h-8 text-accent-gold mx-auto mb-4 group-hover:drop-shadow-[0_0_8px_rgba(200,155,92,0.4)] transition-all duration-300" />
                </motion.div>
                <div className="font-heading text-3xl md:text-5xl font-bold text-cream mb-2 group-hover:text-accent-gold transition-colors duration-500">
                  <AnimatedCounter
                    target={stat.value}
                    isDecimal={stat.isDecimal}
                    isYear={stat.isYear}
                    inView={isInView}
                  />
                  <span className="text-accent-gold">{stat.suffix}</span>
                  {stat.label === "Customer Rating" && (
                    <span className="text-accent-gold ml-1 text-2xl">&#9733;</span>
                  )}
                </div>
                <p className="text-cream/40 text-xs tracking-[0.2em] uppercase">
                  {stat.label}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
