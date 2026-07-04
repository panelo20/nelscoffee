"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform, useMotionValue, useSpring } from "framer-motion";

function MagneticCTAButton({ children, href }: { children: React.ReactNode; href: string }) {
  const ref = useRef<HTMLAnchorElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 200, damping: 15 });
  const springY = useSpring(y, { stiffness: 200, damping: 15 });

  const handleMouseMove = (e: React.MouseEvent) => {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    x.set((e.clientX - rect.left - rect.width / 2) * 0.15);
    y.set((e.clientY - rect.top - rect.height / 2) * 0.15);
  };

  const handleMouseLeave = () => { x.set(0); y.set(0); };

  return (
    <motion.a
      ref={ref}
      href={href}
      onClick={(e) => { e.preventDefault(); document.querySelector(href)?.scrollIntoView({ behavior: "smooth" }); }}
      style={{ x: springX, y: springY }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      whileTap={{ scale: 0.95 }}
      className="group relative inline-flex items-center gap-3 px-10 py-4 bg-accent-gold text-white font-semibold rounded-full transition-all duration-500 hover:shadow-[0_0_40px_rgba(200,155,92,0.4)] hover:-translate-y-0.5 overflow-hidden"
    >
      <span className="absolute inset-0 bg-gradient-to-r from-accent-gold-light to-accent-gold opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-full" />
      <span className="relative z-10">{children}</span>
      <motion.span
        className="relative z-10 inline-block"
        initial={{ x: 0 }}
        whileHover={{ x: 4 }}
      >
        &rarr;
      </motion.span>
    </motion.a>
  );
}

export default function CTABanner() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);

  return (
    <section ref={ref} className="relative py-36 overflow-hidden">
      <motion.div style={{ y: bgY }} className="absolute inset-[-10%]">
        <Image
          src="https://images.unsplash.com/photo-1497935586351-b67a49e012bf?q=80&w=2071&auto=format&fit=crop"
          alt="Coffee cup on wooden table"
          fill
          className="object-cover"
          sizes="100vw"
        />
      </motion.div>

      <div className="absolute inset-0 bg-gradient-to-t from-espresso/90 via-espresso/70 to-espresso/50" />
      <div className="absolute inset-0 bg-gradient-to-r from-espresso/30 via-transparent to-espresso/30" />

      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 rounded-full bg-accent-gold/5 blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-48 h-48 rounded-full bg-accent-gold/5 blur-3xl" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="w-16 h-[1px] bg-accent-gold mx-auto mb-8 origin-center"
          />

          <p className="font-heading text-accent-gold/80 text-lg italic mb-6">
            Ready?
          </p>

          <h2 className="font-heading text-3xl md:text-5xl lg:text-6xl font-bold text-cream mb-4 leading-tight">
            Ready for Your Perfect
          </h2>
          <h2 className="font-heading text-3xl md:text-5xl lg:text-6xl font-bold mb-8 leading-tight">
            <span className="text-gradient">Coffee Break?</span>
          </h2>

          <p className="text-cream/50 text-lg max-w-xl mx-auto mb-12 leading-relaxed">
            Kunjungi kami dan rasakan pengalaman kopi yang tak terlupakan. Kami
            menunggumu!
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <MagneticCTAButton href="#contact">
              Visit Today
            </MagneticCTAButton>
            <a
              href="#menu"
              onClick={(e) => { e.preventDefault(); document.querySelector("#menu")?.scrollIntoView({ behavior: "smooth" }); }}
              className="text-cream/50 hover:text-cream text-sm font-medium tracking-wider uppercase transition-colors duration-300 flex items-center gap-2"
            >
              See Our Location
              <span className="text-accent-gold">&rarr;</span>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
