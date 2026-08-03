'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { motion, useInView, useMotionValue, useSpring } from 'framer-motion';
import { Search } from 'lucide-react';

const STATS = [
  { value: 1200, suffix: '+', label: 'Families Housed' },
  { value: 850, prefix: '₹', suffix: 'Cr+', label: 'Sales Value' },
  { value: 15, suffix: '+', label: 'Years in Trichy' },
  { value: 100, suffix: '%', label: 'RERA Approved' },
];

function Counter({ value, prefix = '', suffix = '' }: { value: number; prefix?: string; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: '-10% 0px' });
  const motionValue = useMotionValue(0);
  const spring = useSpring(motionValue, { duration: 1.4, bounce: 0 });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (inView) motionValue.set(value);
  }, [inView, value, motionValue]);

  useEffect(() => {
    const unsub = spring.on('change', (v) => setDisplay(Math.round(v)));
    return () => unsub();
  }, [spring]);

  return (
    <span ref={ref}>
      {prefix}
      {display.toLocaleString('en-IN')}
      {suffix}
    </span>
  );
}

export default function Hero() {
  const [form, setForm] = useState({ location: '', budget: '', type: 'Apartment' });

  return (
    <section className="relative pt-0">
      <div className="relative h-[92vh] min-h-[640px]">
        <div className="absolute inset-0 overflow-hidden">
          <Image
            src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=2400&q=90"
            alt="Luxury villa exterior at golden hour"
            fill
            priority
            className="object-cover object-center scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/25 to-[#FAF9F6]" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/10 to-black/30" />
        </div>

        <div className="relative h-full max-w-7xl mx-auto px-6 lg:px-10 flex flex-col justify-center pb-24">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="text-white/75 text-xs tracking-[0.3em] uppercase mb-5"
          >
            Trichy&apos;s Address for Fine Living
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="font-[family-name:var(--font-display)] text-white text-[2.75rem] leading-[1.05] sm:text-6xl lg:text-7xl max-w-3xl tracking-tight"
          >
            Luxury living,
            <br />
            built for generations.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.25 }}
            className="text-white/80 text-lg max-w-xl mt-6 font-light"
          >
            Premium apartments, villas and estates across Trichy — every home fully
            RERA and DTCP compliant, with a private advisor from search to keys.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex flex-wrap gap-4 mt-9"
          >
            <a
              href="#properties"
              className="inline-flex items-center px-7 py-3.5 rounded-full bg-[#B68A5A] text-white text-sm font-medium tracking-wide hover:bg-[#9c7449] transition-colors shadow-[0_8px_24px_-8px_rgba(182,138,90,0.6)]"
            >
              Explore Properties
            </a>
            <a
              href="#contact"
              className="inline-flex items-center px-7 py-3.5 rounded-full border border-white/40 bg-white/10 backdrop-blur-md text-white text-sm font-medium tracking-wide hover:bg-white/20 transition-colors"
            >
              Book a Site Visit
            </a>
          </motion.div>
        </div>

        {/* Floating glass search card */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.55 }}
          className="absolute left-1/2 -translate-x-1/2 -bottom-12 w-[92%] max-w-4xl"
        >
          <div className="bg-white/72 backdrop-blur-xl border border-white/40 rounded-2xl shadow-[0_20px_60px_-20px_rgba(28,28,28,0.35)] p-3">
            <div className="grid grid-cols-1 md:grid-cols-[1.4fr_1fr_1fr_auto] gap-2">
              <input
                value={form.location}
                onChange={(e) => setForm({ ...form, location: e.target.value })}
                type="text"
                placeholder="Location — e.g. Cantonment"
                className="px-4 py-3 rounded-xl bg-white/70 text-[#1C1C1C] placeholder:text-[#1C1C1C]/40 text-sm focus:outline-none focus:ring-1 focus:ring-[#B68A5A]"
              />
              <input
                value={form.budget}
                onChange={(e) => setForm({ ...form, budget: e.target.value })}
                type="text"
                placeholder="Budget (₹ Lakhs)"
                className="px-4 py-3 rounded-xl bg-white/70 text-[#1C1C1C] placeholder:text-[#1C1C1C]/40 text-sm focus:outline-none focus:ring-1 focus:ring-[#B68A5A]"
              />
              <select
                value={form.type}
                onChange={(e) => setForm({ ...form, type: e.target.value })}
                className="px-4 py-3 rounded-xl bg-white/70 text-[#1C1C1C] text-sm focus:outline-none focus:ring-1 focus:ring-[#B68A5A]"
              >
                <option>Apartment</option>
                <option>Villa</option>
                <option>Commercial</option>
              </select>
              <button className="flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#1C1C1C] text-white text-sm font-medium hover:bg-[#B68A5A] transition-colors">
                <Search className="w-4 h-4" />
                <span className="hidden sm:inline">Search</span>
              </button>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Stats strip */}
      <div className="bg-[#FAF9F6] pt-24 pb-14">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 grid grid-cols-2 md:grid-cols-4 gap-8">
          {STATS.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="text-center md:text-left"
            >
              <div className="font-[family-name:var(--font-display)] text-3xl sm:text-4xl text-[#1C1C1C] tracking-tight">
                <Counter value={stat.value} prefix={stat.prefix} suffix={stat.suffix} />
              </div>
              <p className="text-xs tracking-[0.15em] uppercase text-[#1C1C1C]/45 mt-1">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}