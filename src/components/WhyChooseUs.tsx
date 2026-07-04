"use client";

import { useRef } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import {
  Bean,
  CoffeeIcon,
  Armchair,
  Wifi,
  SmilePlus,
  Camera,
} from "lucide-react";

const advantages = [
  {
    icon: Bean,
    title: "Premium Arabica Beans",
    description:
      "Biji kopi Arabica pilihan dari perkebunan terbaik di Nusantara, di-roast sempurna untuk cita rasa yang kaya.",
  },
  {
    icon: CoffeeIcon,
    title: "Freshly Brewed Every Day",
    description:
      "Setiap cangkir diseduh segar setiap hari untuk memastikan kualitas dan kesegaran rasa yang konsisten.",
  },
  {
    icon: Armchair,
    title: "Cozy Workspace",
    description:
      "Ruang kerja yang nyaman dengan suasana tenang, ideal untuk bekerja, belajar, atau sekadar bersantai.",
  },
  {
    icon: Wifi,
    title: "Free High-Speed WiFi",
    description:
      "Koneksi internet cepat dan stabil, mendukung produktivitas Anda sepanjang hari.",
  },
  {
    icon: SmilePlus,
    title: "Friendly Barista",
    description:
      "Tim barista kami yang ramah dan berpengalaman siap merekomendasikan minuman terbaik untuk Anda.",
  },
  {
    icon: Camera,
    title: "Instagrammable Interior",
    description:
      "Desain interior estetik yang sempurna untuk foto dan konten media sosial Anda.",
  },
];

function GlowCard({
  children,
  className,
  delay,
  direction,
}: {
  children: React.ReactNode;
  className?: string;
  delay: number;
  direction: "left" | "right" | "up";
}) {
  const ref = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const glowX = useSpring(mouseX, { stiffness: 200, damping: 20 });
  const glowY = useSpring(mouseY, { stiffness: 200, damping: 20 });

  const handleMouseMove = (e: React.MouseEvent) => {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  };

  const handleMouseLeave = () => {
    const rect = ref.current?.getBoundingClientRect();
    mouseX.set(rect ? rect.width / 2 : 150);
    mouseY.set(rect ? rect.height / 2 : 150);
  };

  const initial =
    direction === "left"
      ? { opacity: 0, x: -40 }
      : direction === "right"
      ? { opacity: 0, x: 40 }
      : { opacity: 0, y: 40 };

  return (
    <motion.div
      ref={ref}
      initial={initial}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7, delay, ease: [0.16, 1, 0.3, 1] }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`relative group ${className}`}
    >
      <motion.div
        className="absolute w-40 h-40 rounded-full bg-accent-gold/10 blur-3xl pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{ left: glowX, top: glowY, x: "-50%", y: "-50%" }}
      />
      {children}
    </motion.div>
  );
}

const iconHoverVariants: Record<string, { rotate?: number[]; scale?: number[]; y?: number[] }> = {
  "Premium Arabica Beans": { rotate: [0, 360], scale: [1, 1.2, 1] },
  "Freshly Brewed Every Day": { scale: [1, 1.15, 1], rotate: [0, -5, 5, 0] },
  "Cozy Workspace": { y: [0, -3, 0], rotate: [0, -5, 0] },
  "Free High-Speed WiFi": { scale: [1, 1.2, 0.9, 1.1, 1] },
  "Friendly Barista": { rotate: [0, -10, 10, -5, 0] },
  "Instagrammable Interior": { scale: [1, 1.15, 1], rotate: [0, 5, -5, 0] },
};

export default function WhyChooseUs() {
  return (
    <section className="py-28 bg-espresso relative overflow-hidden">
      <div className="absolute top-10 right-10 opacity-[0.03] pointer-events-none">
        <svg width="500" height="500" viewBox="0 0 200 200">
          <ellipse cx="100" cy="80" rx="60" ry="50" fill="none" stroke="#C89B5C" strokeWidth="0.5" />
          <ellipse cx="100" cy="80" rx="45" ry="38" fill="none" stroke="#C89B5C" strokeWidth="0.5" />
          <path d="M160 80 Q175 70 170 55 Q165 40 155 50" fill="none" stroke="#C89B5C" strokeWidth="0.5" />
        </svg>
      </div>

      <div className="absolute bottom-10 left-10 opacity-[0.02] pointer-events-none rotate-12">
        <svg width="300" height="300" viewBox="0 0 100 100">
          {Array.from({ length: 25 }, (_, i) => (
            <circle key={i} cx={10 + (i % 5) * 20} cy={10 + Math.floor(i / 5) * 20} r="1.5" fill="#F8F5F2" />
          ))}
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="w-12 h-[1px] bg-accent-gold mx-auto mb-6 origin-center"
          />
          <p className="text-accent-gold text-sm tracking-[0.3em] uppercase mb-4 font-medium">
            Why Choose Us
          </p>
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-cream">
            What Makes Us{" "}
            <span className="text-gradient">Special</span>
          </h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {advantages.map((item, i) => {
            const Icon = item.icon;
            const direction = i % 3 === 0 ? "left" : i % 3 === 2 ? "right" : "up";
            return (
              <GlowCard key={item.title} delay={i * 0.1} direction={direction as "left" | "right" | "up"}>
                <div className="relative p-8 rounded-2xl bg-cream/5 border border-cream/10 transition-all duration-500 hover:-translate-y-2 hover:bg-cream/[0.08] hover:border-accent-gold/20 hover:shadow-2xl hover:shadow-accent-gold/5 h-full">
                  <motion.div
                    whileHover={iconHoverVariants[item.title]}
                    transition={{ duration: 0.5 }}
                    className="w-14 h-14 rounded-xl bg-accent-gold/10 flex items-center justify-center mb-6 group-hover:bg-accent-gold/20 transition-colors duration-300"
                  >
                    <Icon className="w-7 h-7 text-accent-gold" />
                  </motion.div>
                  <h3 className="font-heading text-xl font-semibold text-cream mb-3 group-hover:text-accent-gold transition-colors duration-300">
                    {item.title}
                  </h3>
                  <p className="text-cream/50 text-sm leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </GlowCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}
