"use client";

import { useRef, useState, useEffect } from "react";
import Image from "next/image";
import { motion, useMotionValue, useSpring, PanInfo } from "framer-motion";
import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Rina Maharani",
    role: "Freelance Designer",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=987&auto=format&fit=crop",
    text: "Tempatnya nyaman banget buat kerja. Kopinya juga konsisten enak! WiFi kencang dan suasananya bikin betah seharian.",
    rating: 5,
  },
  {
    name: "Adi Pratama",
    role: "Content Creator",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=987&auto=format&fit=crop",
    text: "Interiornya estetik, cocok buat nongkrong dan foto-foto. Setiap sudut coffee shop ini Instagrammable banget!",
    rating: 5,
  },
  {
    name: "Sari Dewi",
    role: "Mahasiswa",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=1170&auto=format&fit=crop",
    text: "Pelayanannya ramah dan harga masih masuk akal. Signature Latte-nya jadi favorit saya setiap kali ke sini!",
    rating: 5,
  },
  {
    name: "Budi Setiawan",
    role: "Software Engineer",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=1170&auto=format&fit=crop",
    text: "Suasananya perfect buat coding seharian. Espresso-nya strong, WiFi-nya stabil. Sudah jadi second office saya!",
    rating: 5,
  },
  {
    name: "Maya Putri",
    role: "Photographer",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=1064&auto=format&fit=crop",
    text: "Lighting-nya natural banget, setiap sudut bisa jadi background foto yang aesthetic. Matcha Latte-nya juga top!",
    rating: 5,
  },
];

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const dragX = useMotionValue(0);
  const springX = useSpring(dragX, { stiffness: 300, damping: 30 });

  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [isPaused]);

  const handleDragEnd = (_: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    const threshold = 50;
    if (info.offset.x < -threshold) {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    } else if (info.offset.x > threshold) {
      setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
    }
  };

  const getVisibleIndices = () => {
    const prev = (currentIndex - 1 + testimonials.length) % testimonials.length;
    const next = (currentIndex + 1) % testimonials.length;
    return [prev, currentIndex, next];
  };

  const visibleIndices = getVisibleIndices();

  return (
    <section id="testimonials" className="py-28 bg-cream-dark relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-espresso/10 to-transparent" />

      <div className="absolute top-20 left-20 opacity-[0.03] pointer-events-none">
        <svg width="200" height="200" viewBox="0 0 24 24" fill="currentColor" className="text-espresso">
          <path d="M3 21c3 0 7-1 7-8V5c0-1.25-.756-2.017-2-2H4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2 1 0 1 0 1 1v1c0 1-1 2-2 2s-1 .008-1 1.031V20c0 1 0 1 1 1z" />
          <path d="M15 21c3 0 7-1 7-8V5c0-1.25-.757-2.017-2-2h-4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2h.75c0 2.25.25 4-2.75 5v3c0 1 0 1 1 1z" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <div className="flex items-center justify-center gap-4 mb-4">
            <div className="w-12 h-[1px] bg-accent-gold" />
            <p className="text-accent-gold text-sm tracking-[0.3em] uppercase font-medium">
              Testimonials
            </p>
            <div className="w-12 h-[1px] bg-accent-gold" />
          </div>
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-espresso">
            What Our Customers{" "}
            <span className="text-outline">Say</span>
          </h2>
        </motion.div>

        <div
          ref={containerRef}
          className="relative"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          <div className="hidden md:grid md:grid-cols-3 gap-8">
            {visibleIndices.map((idx, pos) => {
              const item = testimonials[idx];
              const isCenter = pos === 1;
              return (
                <motion.div
                  key={`${idx}-${currentIndex}`}
                  initial={{ opacity: 0, scale: isCenter ? 0.9 : 0.85, y: isCenter ? 20 : 0, x: pos === 0 ? -30 : pos === 2 ? 30 : 0 }}
                  animate={{ opacity: isCenter ? 1 : 0.6, scale: isCenter ? 1 : 0.92, y: 0, x: 0 }}
                  transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  className={`relative bg-white rounded-2xl p-8 shadow-sm transition-all duration-500 ${
                    isCenter ? "shadow-xl shadow-espresso/10 z-10" : "opacity-60"
                  }`}
                >
                  <div className="flex gap-1 mb-4">
                    {Array.from({ length: item.rating }).map((_, j) => (
                      <Star key={j} className="w-4 h-4 fill-accent-gold text-accent-gold" />
                    ))}
                  </div>

                  <p className="text-coffee-brown/70 leading-relaxed mb-6 italic text-sm">
                    &ldquo;{item.text}&rdquo;
                  </p>

                  <div className="flex items-center gap-4">
                    <div className="relative w-12 h-12 rounded-full overflow-hidden ring-2 ring-accent-gold/30 ring-offset-2 ring-offset-white">
                      <Image src={item.avatar} alt={item.name} fill className="object-cover" sizes="48px" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-espresso text-sm">{item.name}</h4>
                      <p className="text-coffee-brown/40 text-xs">{item.role}</p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>

          <motion.div
            className="md:hidden"
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            style={{ x: springX }}
            onDragEnd={handleDragEnd}
          >
            {(() => {
              const item = testimonials[currentIndex];
              return (
                <motion.div
                  key={currentIndex}
                  initial={{ opacity: 0, x: 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -50 }}
                  transition={{ duration: 0.4 }}
                  className="bg-white rounded-2xl p-8 shadow-xl shadow-espresso/10"
                >
                  <div className="flex gap-1 mb-4">
                    {Array.from({ length: item.rating }).map((_, j) => (
                      <Star key={j} className="w-4 h-4 fill-accent-gold text-accent-gold" />
                    ))}
                  </div>
                  <p className="text-coffee-brown/70 leading-relaxed mb-6 italic text-sm">
                    &ldquo;{item.text}&rdquo;
                  </p>
                  <div className="flex items-center gap-4">
                    <div className="relative w-12 h-12 rounded-full overflow-hidden ring-2 ring-accent-gold/30 ring-offset-2 ring-offset-white">
                      <Image src={item.avatar} alt={item.name} fill className="object-cover" sizes="48px" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-espresso text-sm">{item.name}</h4>
                      <p className="text-coffee-brown/40 text-xs">{item.role}</p>
                    </div>
                  </div>
                </motion.div>
              );
            })()}
          </motion.div>

          <div className="flex items-center justify-center gap-3 mt-10">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrentIndex(i)}
                aria-label={`Go to testimonial ${i + 1}`}
                className="relative h-2 rounded-full overflow-hidden transition-all duration-300"
                style={{ width: currentIndex === i ? 32 : 8 }}
              >
                <div className={`absolute inset-0 rounded-full transition-colors duration-300 ${
                  currentIndex === i ? "bg-accent-gold" : "bg-espresso/20"
                }`} />
                {currentIndex === i && !isPaused && (
                  <motion.div
                    className="absolute inset-0 bg-accent-gold-dark rounded-full origin-left"
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: 5, ease: "linear" }}
                    key={`progress-${currentIndex}`}
                  />
                )}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
