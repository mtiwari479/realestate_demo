'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { Star } from 'lucide-react';
import { testimonials } from '@/lib/real-estate-data';

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-24 px-6 lg:px-10 bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-14">
          <p className="text-xs tracking-[0.3em] uppercase text-[#B68A5A] mb-3">Client Stories</p>
          <h2 className="font-[family-name:var(--font-display)] text-4xl sm:text-5xl text-[#1C1C1C] tracking-tight">
            What our clients say
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className="bg-[#FAF9F6]/80 backdrop-blur-md border border-[#1C1C1C]/[0.06] rounded-[24px] p-7 shadow-[0_1px_2px_rgba(28,28,28,0.03)]"
            >
              <div className="flex gap-1 mb-5">
                {[...Array(5)].map((_, s) => (
                  <Star key={s} className="w-3.5 h-3.5 fill-[#B68A5A] text-[#B68A5A]" />
                ))}
              </div>
              <p className="text-[#1C1C1C]/75 text-[15px] leading-relaxed font-light mb-6">&ldquo;{t.quote}&rdquo;</p>
              <div className="flex items-center gap-3">
                <div className="relative w-10 h-10 rounded-full overflow-hidden flex-shrink-0">
                  <Image src={t.avatar} alt={t.name} fill className="object-cover" />
                </div>
                <div>
                  <p className="font-medium text-[#1C1C1C] text-sm">{t.name}</p>
                  <p className="text-xs text-[#1C1C1C]/45">{t.property}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}