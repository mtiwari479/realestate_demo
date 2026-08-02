'use client';

import { motion } from 'framer-motion';
import { properties } from '@/lib/real-estate-data';
import PropertyCard from './PropertyCard';

export default function Properties() {
  return (
    <section id="properties" className="py-24 px-6 lg:px-10 bg-[#FAF9F6]">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col items-center text-center mb-14">
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-xs tracking-[0.3em] uppercase text-[#B68A5A] mb-3"
          >
            Curated Portfolio
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-[family-name:var(--font-display)] text-4xl sm:text-5xl text-[#1C1C1C] tracking-tight"
          >
            Featured Properties
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.18 }}
            className="text-[#1C1C1C]/55 mt-4 max-w-md font-light"
          >
            Handpicked residences across Trichy, each verified for legal compliance and build quality.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {properties.map((prop, i) => (
            <PropertyCard key={prop.id} property={prop} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}