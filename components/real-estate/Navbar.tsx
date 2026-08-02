'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Home } from 'lucide-react';

const LINKS = [
  { href: '#properties', label: 'Properties' },
  { href: '#about', label: 'About' },
  { href: '#testimonials', label: 'Testimonials' },
  { href: '#contact', label: 'Contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -32, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-white/70 backdrop-blur-xl border-b border-white/40 shadow-[0_1px_0_0_rgba(28,28,28,0.04)]'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-4 flex justify-between items-center">
        <a href="#" className="flex items-center gap-2.5 group">
          <span
            className={`flex items-center justify-center w-9 h-9 rounded-full border transition-colors ${
              scrolled ? 'border-[#1C1C1C]/15 text-[#1C1C1C]' : 'border-white/40 text-white'
            }`}
          >
            <Home className="w-4 h-4" />
          </span>
          <span className="flex flex-col leading-none">
            <span
              className={`font-[family-name:var(--font-display)] text-lg tracking-tight transition-colors ${
                scrolled ? 'text-[#1C1C1C]' : 'text-white'
              }`}
            >
              MyRefrence
            </span>
            <span
              className={`text-[10px] tracking-[0.2em] uppercase transition-colors ${
                scrolled ? 'text-[#B68A5A]' : 'text-white/70'
              }`}
            >
              10.79°N · 78.70°E
            </span>
          </span>
        </a>

        <div className="hidden md:flex items-center gap-9 text-[13px] tracking-wide">
          {LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`relative py-1 transition-colors group ${
                scrolled ? 'text-[#1C1C1C]/75 hover:text-[#1C1C1C]' : 'text-white/85 hover:text-white'
              }`}
            >
              {link.label}
              <span
                className={`absolute left-0 -bottom-0.5 h-px w-0 group-hover:w-full transition-all duration-300 ${
                  scrolled ? 'bg-[#B68A5A]' : 'bg-white'
                }`}
              />
            </a>
          ))}
        </div>

        <a
          href="#contact"
          className={`hidden sm:inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-[13px] font-medium tracking-wide transition-all duration-300 ${
            scrolled
              ? 'bg-[#1C1C1C] text-white hover:bg-[#B68A5A]'
              : 'bg-white/15 backdrop-blur-md border border-white/30 text-white hover:bg-white/25'
          }`}
        >
          Book a Visit
        </a>
      </div>
    </motion.nav>
  );
}