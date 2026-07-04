"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Coffee, MapPin, Phone, Mail, ArrowUp, Send } from "lucide-react";

const navLinks = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#menu", label: "Menu" },
  { href: "#gallery", label: "Gallery" },
  { href: "#testimonials", label: "Testimonials" },
];

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

function FacebookIcon({ className }: { className?: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}

function TwitterIcon({ className }: { className?: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
    </svg>
  );
}

const socialLinks = [
  { icon: InstagramIcon, href: "#", label: "Instagram" },
  { icon: FacebookIcon, href: "#", label: "Facebook" },
  { icon: TwitterIcon, href: "#", label: "Twitter" },
];

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleNavClick = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail("");
      setTimeout(() => setSubscribed(false), 3000);
    }
  };

  return (
    <footer id="contact" className="bg-espresso pt-20 pb-8 relative">
      <div className="absolute top-0 left-0 right-0">
        <svg viewBox="0 0 1440 40" fill="none" preserveAspectRatio="none" className="w-full h-10 text-cream-dark">
          <path d="M0 40L1440 40L1440 0C1200 30 960 40 720 30C480 20 240 30 0 0L0 40Z" fill="currentColor" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-1"
          >
            <div className="flex items-center gap-2 mb-4">
              <Coffee className="w-8 h-8 text-accent-gold" />
              <span className="font-heading text-2xl font-bold text-cream tracking-wider">
                NELS
              </span>
            </div>
            <div className="w-8 h-[1px] bg-accent-gold/30 mb-4" />
            <p className="font-heading text-cream/40 text-sm italic mb-6">
              Every Cup Tells a Story.
            </p>
            <p className="text-cream/30 text-sm leading-relaxed">
              Tempat di mana kopi berkualitas bertemu dengan suasana yang hangat
              dan penuh inspirasi.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          >
            <h3 className="font-heading text-lg font-semibold text-cream mb-6">
              Navigation
            </h3>
            <ul className="space-y-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => { e.preventDefault(); handleNavClick(link.href); }}
                    className="text-cream/40 text-sm hover:text-accent-gold transition-colors duration-300 inline-flex items-center gap-0 group"
                  >
                    <span className="w-0 group-hover:w-4 h-[1px] bg-accent-gold transition-all duration-300 mr-0 group-hover:mr-2" />
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          >
            <h3 className="font-heading text-lg font-semibold text-cream mb-6">
              Contact
            </h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 group">
                <MapPin className="w-4 h-4 text-accent-gold mt-0.5 shrink-0 group-hover:scale-110 transition-transform duration-300" />
                <span className="text-cream/40 text-sm group-hover:text-cream/60 transition-colors duration-300">
                  Jl. Kopi Nusantara No. 42, Jakarta Selatan, 12345
                </span>
              </li>
              <li className="flex items-center gap-3 group">
                <Phone className="w-4 h-4 text-accent-gold shrink-0 group-hover:scale-110 transition-transform duration-300" />
                <span className="text-cream/40 text-sm group-hover:text-cream/60 transition-colors duration-300">+62 812-3456-7890</span>
              </li>
              <li className="flex items-center gap-3 group">
                <Mail className="w-4 h-4 text-accent-gold shrink-0 group-hover:scale-110 transition-transform duration-300" />
                <span className="text-cream/40 text-sm group-hover:text-cream/60 transition-colors duration-300">hello@nelscoffee.id</span>
              </li>
            </ul>

            <div className="mt-8">
              <h4 className="text-cream/60 text-xs tracking-wider uppercase mb-3">Hours</h4>
              <ul className="space-y-2 text-cream/40 text-sm">
                <li className="flex justify-between"><span>Mon - Fri</span><span>07:00 - 22:00</span></li>
                <li className="flex justify-between"><span>Saturday</span><span>08:00 - 23:00</span></li>
                <li className="flex justify-between"><span>Sunday</span><span>08:00 - 21:00</span></li>
              </ul>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          >
            <h3 className="font-heading text-lg font-semibold text-cream mb-6">
              Newsletter
            </h3>
            <p className="text-cream/40 text-sm mb-4">
              Dapatkan info promo dan event terbaru dari kami.
            </p>
            <form onSubmit={handleSubscribe} className="relative">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email address"
                className="w-full bg-cream/5 border border-cream/10 rounded-full px-5 py-3 pr-12 text-sm text-cream placeholder:text-cream/30 focus:outline-none focus:border-accent-gold/40 transition-colors duration-300"
                required
              />
              <button
                type="submit"
                className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-accent-gold flex items-center justify-center text-white hover:bg-accent-gold-light transition-colors duration-300"
                aria-label="Subscribe"
              >
                <Send className="w-3.5 h-3.5" />
              </button>
            </form>
            {subscribed && (
              <motion.p
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-accent-gold text-xs mt-2"
              >
                Terima kasih telah berlangganan!
              </motion.p>
            )}

            <div className="flex gap-3 mt-8">
              {socialLinks.map((social, i) => {
                const Icon = social.icon;
                return (
                  <motion.a
                    key={social.label}
                    href={social.href}
                    aria-label={social.label}
                    initial={{ opacity: 0, scale: 0.5 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.4 + i * 0.1 }}
                    whileHover={{ scale: 1.15, y: -2 }}
                    className="w-10 h-10 rounded-full bg-cream/5 border border-cream/10 flex items-center justify-center text-cream/40 hover:bg-accent-gold hover:border-accent-gold hover:text-white transition-all duration-300"
                  >
                    <Icon className="w-4 h-4" />
                  </motion.a>
                );
              })}
            </div>
          </motion.div>
        </div>

        <div className="border-t border-cream/10 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-cream/20 text-sm">
            &copy; {new Date().getFullYear()} Nels Coffee. All rights reserved.
          </p>

          <div className="flex items-center gap-6">
            <span className="text-cream/20 text-xs hover:text-cream/40 transition-colors duration-300 cursor-pointer">
              Privacy Policy
            </span>
            <span className="text-cream/20 text-xs hover:text-cream/40 transition-colors duration-300 cursor-pointer">
              Terms of Service
            </span>
            <button
              onClick={scrollToTop}
              className="w-10 h-10 rounded-full border border-cream/10 flex items-center justify-center text-cream/30 hover:text-accent-gold hover:border-accent-gold/40 transition-all duration-300 hover:-translate-y-1"
              aria-label="Back to top"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
