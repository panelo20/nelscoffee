"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";

function DecorativeDots() {
  return (
    <svg width="120" height="120" viewBox="0 0 120 120" className="absolute -top-8 -left-8 opacity-10 text-accent-gold">
      {Array.from({ length: 36 }, (_, i) => (
        <circle
          key={i}
          cx={10 + (i % 6) * 20}
          cy={10 + Math.floor(i / 6) * 20}
          r="2"
          fill="currentColor"
        />
      ))}
    </svg>
  );
}

export default function About() {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], [60, -60]);
  const textY = useTransform(scrollYProgress, [0, 1], [30, -30]);

  return (
    <section id="about" ref={sectionRef} className="py-28 bg-cream relative overflow-hidden">
      <div className="absolute top-20 right-10 opacity-[0.03] pointer-events-none">
        <svg width="400" height="400" viewBox="0 0 200 200">
          <path
            d="M100 10 C130 10, 160 30, 170 60 C180 90, 170 120, 150 140 C130 160, 100 170, 80 160 C60 150, 50 130, 40 110 C30 90, 20 60, 40 35 C60 10, 80 10, 100 10Z"
            fill="none"
            stroke="#2B1D18"
            strokeWidth="1"
          />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 lg:gap-20 items-center">
          <motion.div style={{ y: imageY }} className="relative">
            <DecorativeDots />

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="relative aspect-[4/5] rounded-2xl overflow-hidden shadow-2xl shadow-espresso/20"
            >
              <Image
                src="https://images.unsplash.com/photo-1442512595331-e89e73853f31?q=80&w=2070&auto=format&fit=crop"
                alt="Interior cozy Nels Coffee"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-espresso/20 to-transparent" />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30, rotate: 0 }}
              whileInView={{ opacity: 1, x: 0, rotate: -2 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="absolute -bottom-8 -right-4 w-52 h-52 rounded-2xl overflow-hidden border-4 border-cream shadow-2xl hidden md:block"
            >
              <Image
                src="https://images.unsplash.com/photo-1507133750040-4a8f57021571?q=80&w=987&auto=format&fit=crop"
                alt="Barista Nels Coffee sedang menyeduh kopi"
                fill
                className="object-cover"
                sizes="208px"
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 }}
              className="absolute -bottom-4 left-6 bg-accent-gold text-white px-5 py-3 rounded-xl shadow-lg hidden md:flex items-center gap-2"
            >
              <span className="font-heading text-2xl font-bold">5+</span>
              <span className="text-xs leading-tight">Years of<br />Experience</span>
            </motion.div>
          </motion.div>

          <motion.div style={{ y: textY }}>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-[1px] bg-accent-gold" />
                <p className="text-accent-gold text-sm tracking-[0.3em] uppercase font-medium">
                  Our Story
                </p>
              </div>

              <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-espresso mb-8 leading-tight">
                More Than Just{" "}
                <span className="text-outline">a Coffee Shop</span>
              </h2>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="space-y-4 text-coffee-brown/70 leading-relaxed"
            >
              <p className="first-letter:text-4xl first-letter:font-heading first-letter:font-bold first-letter:text-espresso first-letter:float-left first-letter:mr-2 first-letter:mt-1">
                Nels Coffee lahir dari kecintaan mendalam terhadap kopi dan
                keinginan untuk menciptakan ruang di mana setiap orang merasa
                diterima. Kami percaya bahwa secangkir kopi yang baik dapat
                mengubah hari biasa menjadi luar biasa.
              </p>
              <p>
                Setiap biji kopi yang kami gunakan dipilih langsung dari
                perkebunan terbaik di Indonesia, di-roast dengan penuh perhatian,
                dan diseduh oleh barista berpengalaman yang memahami seni di
                balik setiap cangkir.
              </p>
              <p>
                Lebih dari sekadar tempat minum kopi, Nels Coffee adalah ruang
                untuk berkreasi, berdiskusi, dan menemukan inspirasi dalam
                suasana yang hangat dan nyaman.
              </p>
            </motion.div>

            <div className="grid grid-cols-2 gap-6 mt-10">
              {[
                { num: "01", title: "Passion", desc: "Kecintaan pada setiap proses" },
                { num: "02", title: "Quality", desc: "Hanya biji kopi terbaik" },
                { num: "03", title: "Community", desc: "Ruang untuk semua orang" },
                { num: "04", title: "Experience", desc: "Pengalaman yang berkesan" },
              ].map((item, i) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.4 + i * 0.1 }}
                  className="border-l-2 border-accent-gold/30 pl-4 hover:border-accent-gold transition-colors duration-300 group"
                >
                  <span className="text-accent-gold/40 text-xs font-mono group-hover:text-accent-gold transition-colors duration-300">
                    {item.num}
                  </span>
                  <h3 className="font-heading text-lg font-semibold text-espresso mt-1">
                    {item.title}
                  </h3>
                  <p className="text-coffee-brown/50 text-sm mt-1">{item.desc}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
