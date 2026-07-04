"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { ArrowRight } from "lucide-react";

const menuItems = [
  {
    name: "Signature Latte",
    description: "Espresso pilihan dengan steamed milk dan sentuhan vanilla bean.",
    price: "Rp 38.000",
    image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?q=80&w=2069&auto=format&fit=crop",
    tag: "Best Seller",
  },
  {
    name: "Caramel Macchiato",
    description: "Espresso, vanilla, steamed milk, dan drizzle caramel premium.",
    price: "Rp 42.000",
    image: "https://images.unsplash.com/photo-1485808191679-5f86510681a2?q=80&w=987&auto=format&fit=crop",
  },
  {
    name: "Cappuccino",
    description: "Espresso klasik dengan foam susu lembut dan taburan cocoa.",
    price: "Rp 35.000",
    image: "https://images.unsplash.com/photo-1572442388796-11668a67e53d?q=80&w=1035&auto=format&fit=crop",
  },
  {
    name: "Espresso",
    description: "Single origin espresso dengan body yang kuat dan crema sempurna.",
    price: "Rp 25.000",
    image: "https://images.unsplash.com/photo-1510707577719-ae7c14805e3a?q=80&w=2070&auto=format&fit=crop",
    tag: "Classic",
  },
  {
    name: "Matcha Latte",
    description: "Matcha ceremonial grade dari Jepang dengan steamed milk creamy.",
    price: "Rp 40.000",
    image: "https://images.unsplash.com/photo-1515823064-d6e0c04616a7?q=80&w=2071&auto=format&fit=crop",
    tag: "Popular",
  },
  {
    name: "Butter Croissant",
    description: "Croissant renyah berlapis-lapis dengan premium French butter.",
    price: "Rp 28.000",
    image: "https://images.unsplash.com/photo-1555507036-ab1f4038024a?q=80&w=1026&auto=format&fit=crop",
  },
];

function TiltCard({ children, className }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  const springRotateX = useSpring(rotateX, { stiffness: 200, damping: 20 });
  const springRotateY = useSpring(rotateY, { stiffness: 200, damping: 20 });

  const handleMouseMove = (e: React.MouseEvent) => {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    rotateX.set(y * -8);
    rotateY.set(x * 8);
  };

  const handleMouseLeave = () => {
    rotateX.set(0);
    rotateY.set(0);
  };

  return (
    <div className={`perspective-1000 ${className}`}>
      <motion.div
        ref={ref}
        style={{ rotateX: springRotateX, rotateY: springRotateY }}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="preserve-3d"
      >
        {children}
      </motion.div>
    </div>
  );
}

export default function FeaturedMenu() {
  return (
    <section id="menu" className="py-28 bg-cream relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-accent-gold/20 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="flex flex-col md:flex-row md:items-end md:justify-between mb-16"
        >
          <div>
            <div className="flex items-center gap-4 mb-4">
              <div className="w-12 h-[1px] bg-accent-gold" />
              <p className="text-accent-gold text-sm tracking-[0.3em] uppercase font-medium">
                Our Menu
              </p>
            </div>
            <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-espresso">
              Featured{" "}
              <span className="text-gradient">Selection</span>
            </h2>
          </div>
          <motion.a
            href="#menu"
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="mt-6 md:mt-0 flex items-center gap-2 text-coffee-brown/60 hover:text-accent-gold transition-colors duration-300 group text-sm font-medium"
          >
            View Full Menu
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
          </motion.a>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {menuItems.map((item, i) => (
            <motion.div
              key={item.name}
              initial={{ opacity: 0, y: i < 3 ? 40 : -40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
            >
              <TiltCard>
                <div className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-2xl hover:shadow-espresso/10 transition-all duration-500">
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-110"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-espresso/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    {item.tag && (
                      <span className="absolute top-4 left-4 bg-accent-gold/90 text-white text-xs font-medium px-3 py-1 rounded-full backdrop-blur-sm">
                        {item.tag}
                      </span>
                    )}
                  </div>
                  <div className="p-6">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="font-heading text-xl font-semibold text-espresso group-hover:text-coffee-brown transition-colors duration-300">
                        {item.name}
                      </h3>
                      <span className="bg-accent-gold/10 text-accent-gold font-semibold text-xs px-3 py-1 rounded-full">
                        {item.price}
                      </span>
                    </div>
                    <p className="text-coffee-brown/50 text-sm leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
