"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform, useMotionValue, useSpring } from "framer-motion";

function SteamSVG() {
  return (
    <div className="absolute top-[20%] left-1/2 -translate-x-1/2 pointer-events-none opacity-30">
      <svg width="60" height="80" viewBox="0 0 60 80" fill="none">
        <path
          d="M30 80 C30 60, 15 55, 15 40 C15 25, 30 20, 30 0"
          stroke="white"
          strokeWidth="1.5"
          strokeLinecap="round"
          fill="none"
          className="animate-steam"
          style={{ filter: "blur(2px)" }}
        />
        <path
          d="M20 80 C20 55, 35 50, 35 35 C35 20, 20 15, 20 0"
          stroke="white"
          strokeWidth="1"
          strokeLinecap="round"
          fill="none"
          className="animate-steam-delay"
          style={{ filter: "blur(3px)" }}
        />
        <path
          d="M40 80 C40 58, 25 52, 25 38 C25 24, 40 18, 40 0"
          stroke="white"
          strokeWidth="1.2"
          strokeLinecap="round"
          fill="none"
          className="animate-steam-delay-2"
          style={{ filter: "blur(2.5px)" }}
        />
      </svg>
    </div>
  );
}

const PARTICLES = [
  { id: 0, left: "15%", size: 6, duration: 14, delay: 2, opacity: 0.15 },
  { id: 1, left: "28%", size: 8, duration: 18, delay: 5, opacity: 0.2 },
  { id: 2, left: "42%", size: 5, duration: 22, delay: 1, opacity: 0.12 },
  { id: 3, left: "55%", size: 10, duration: 16, delay: 8, opacity: 0.18 },
  { id: 4, left: "68%", size: 7, duration: 25, delay: 3, opacity: 0.25 },
  { id: 5, left: "80%", size: 4, duration: 20, delay: 6, opacity: 0.14 },
  { id: 6, left: "35%", size: 9, duration: 28, delay: 9, opacity: 0.22 },
  { id: 7, left: "72%", size: 6, duration: 15, delay: 4, opacity: 0.16 },
];

function FloatingParticles() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {PARTICLES.map((p) => (
        <div
          key={p.id}
          className="absolute rounded-full bg-accent-gold/20"
          style={{
            left: p.left,
            bottom: "-20px",
            width: p.size,
            height: p.size,
            opacity: p.opacity,
            animation: `float-particle ${p.duration}s ease-in-out ${p.delay}s infinite`,
            filter: "blur(1px)",
          }}
        />
      ))}
    </div>
  );
}

const wordVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
    },
  },
};

const wordChild = {
  hidden: { y: "110%", opacity: 0 },
  visible: {
    y: "0%",
    opacity: 1,
    transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] as const },
  },
};

function AnimatedHeadline({ text, className, delay = 0 }: { text: string; className?: string; delay?: number }) {
  const words = text.split(" ");
  return (
    <motion.span
      variants={wordVariants}
      initial="hidden"
      animate="visible"
      transition={{ delayChildren: delay }}
      className={className}
    >
      {words.map((word, i) => (
        <span key={i} className="inline-block overflow-hidden mr-[0.3em]">
          <motion.span variants={wordChild} className="inline-block">
            {word}
          </motion.span>
        </span>
      ))}
    </motion.span>
  );
}

function MagneticButton({
  children,
  href,
  variant = "primary",
}: {
  children: React.ReactNode;
  href: string;
  variant?: "primary" | "secondary";
}) {
  const ref = useRef<HTMLAnchorElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 200, damping: 15 });
  const springY = useSpring(y, { stiffness: 200, damping: 15 });

  const handleMouseMove = (e: React.MouseEvent) => {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    x.set((e.clientX - centerX) * 0.15);
    y.set((e.clientY - centerY) * 0.15);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault();
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  const baseClass =
    variant === "primary"
      ? "px-8 py-4 bg-accent-gold text-white font-semibold rounded-full overflow-hidden transition-all duration-500 hover:shadow-[0_0_30px_rgba(200,155,92,0.4)] group"
      : "px-8 py-4 border-2 border-white/30 text-white font-semibold rounded-full transition-all duration-500 hover:border-accent-gold hover:shadow-[0_0_20px_rgba(200,155,92,0.2)] group";

  return (
    <motion.a
      ref={ref}
      href={href}
      onClick={handleClick}
      style={{ x: springX, y: springY }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      whileTap={{ scale: 0.95 }}
      className={baseClass}
    >
      <span className="relative z-10 flex items-center gap-2">
        {children}
        <motion.span
          className="inline-block"
          initial={{ x: 0 }}
          whileHover={{ x: 4 }}
          transition={{ type: "spring", stiffness: 300 }}
        >
          &rarr;
        </motion.span>
      </span>
    </motion.a>
  );
}

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [0, 150]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springX = useSpring(mouseX, { stiffness: 50, damping: 20 });
  const springY = useSpring(mouseY, { stiffness: 50, damping: 20 });

  const handleMouseMove = (e: React.MouseEvent) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left - rect.width / 2) / 40;
    const yVal = (e.clientY - rect.top - rect.height / 2) / 40;
    mouseX.set(x);
    mouseY.set(yVal);
  };

  return (
    <section
      id="home"
      ref={ref}
      onMouseMove={handleMouseMove}
      className="relative h-screen flex items-center justify-center overflow-hidden"
    >
      <motion.div style={{ y, scale }} className="absolute inset-0">
        <motion.div style={{ x: springX, y: springY }} className="absolute inset-[-20px]">
          <Image
            src="https://images.unsplash.com/photo-1447933601403-0c6688de566e?q=80&w=2061&auto=format&fit=crop"
            alt="Nels Coffee interior with warm lighting"
            fill
            className="object-cover animate-ken-burns"
            priority
            sizes="100vw"
            quality={85}
          />
        </motion.div>
      </motion.div>

      <div className="absolute inset-0 bg-gradient-to-b from-espresso/60 via-espresso/40 to-espresso/80" />
      <div className="absolute inset-0 bg-gradient-to-r from-espresso/30 via-transparent to-espresso/30" />

      <FloatingParticles />
      <SteamSVG />

      <motion.div style={{ opacity }} className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 1, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="w-16 h-[1px] bg-accent-gold mx-auto mb-6 origin-center"
        />

        <motion.p
          initial={{ opacity: 0, letterSpacing: "0.1em" }}
          animate={{ opacity: 1, letterSpacing: "0.3em" }}
          transition={{ duration: 1.2, delay: 0.3 }}
          className="text-accent-gold text-sm md:text-base uppercase mb-8 font-medium"
        >
          Every Cup Tells a Story
        </motion.p>

        <h1 className="font-heading text-4xl md:text-6xl lg:text-7xl text-white font-bold leading-tight mb-3">
          <AnimatedHeadline text="Brewed with Passion," delay={0.5} />
        </h1>
        <h1 className="font-heading text-4xl md:text-6xl lg:text-7xl font-bold leading-tight mb-8">
          <AnimatedHeadline text="Served with Heart." className="text-gradient" delay={0.9} />
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.5 }}
          className="text-white/70 text-base md:text-lg max-w-2xl mx-auto mb-12 leading-relaxed"
        >
          Nikmati kopi pilihan terbaik dengan biji berkualitas, suasana nyaman,
          dan pelayanan yang membuat setiap kunjungan terasa istimewa.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.8 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <MagneticButton href="#menu" variant="primary">
            Explore Menu
          </MagneticButton>
          <MagneticButton href="#contact" variant="secondary">
            Visit Us
          </MagneticButton>
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.2 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10"
      >
        <a
          href="#statistics"
          onClick={(e) => {
            e.preventDefault();
            document.querySelector("#statistics")?.scrollIntoView({ behavior: "smooth" });
          }}
          className="flex flex-col items-center gap-3 text-white/50 hover:text-white/80 transition-colors duration-300"
        >
          <span className="text-[10px] tracking-[0.4em] uppercase">Scroll</span>
          <div className="w-[1px] h-8 bg-white/30 rounded-full overflow-hidden">
            <div className="w-full h-full bg-accent-gold animate-scroll-line" />
          </div>
        </a>
      </motion.div>
    </section>
  );
}
