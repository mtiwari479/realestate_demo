'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { Bed, Bath, Ruler, MapPin, ShieldCheck, CalendarCheck2, MessageCircle, Heart } from 'lucide-react';
import { useState } from 'react';
import type { Property } from '@/lib/real-estate-data';

export default function PropertyCard({ property, index }: { property: Property; index: number }) {
  const [saved, setSaved] = useState(false);

  return (
    <motion.article
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-8% 0px' }}
      transition={{ duration: 0.55, delay: (index % 3) * 0.1 }}
      whileHover={{ y: -6 }}
      className="group bg-white rounded-[28px] overflow-hidden border border-[#1C1C1C]/[0.06] shadow-[0_1px_2px_rgba(28,28,28,0.04)] hover:shadow-[0_30px_60px_-24px_rgba(28,28,28,0.25)] transition-shadow duration-500"
    >
      <div className="relative h-64 overflow-hidden">
        <Image
          src={property.image}
          alt={property.title}
          fill
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.08]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent" />

        {property.featured && (
          <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-[#B68A5A] text-white text-[10px] tracking-[0.15em] uppercase font-medium">
            Featured
          </span>
        )}

        <button
          onClick={() => setSaved((s) => !s)}
          aria-label="Save property"
          className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/25 backdrop-blur-md border border-white/40 flex items-center justify-center hover:bg-white/40 transition-colors"
        >
          <Heart className={`w-4 h-4 transition-colors ${saved ? 'fill-[#B68A5A] text-[#B68A5A]' : 'text-white'}`} />
        </button>

        <div className="absolute bottom-4 left-4 px-3.5 py-1.5 rounded-full bg-white/85 backdrop-blur-md text-[#1C1C1C] text-sm font-semibold">
          ₹{property.price}
        </div>
      </div>

      <div className="p-6">
        <h3 className="font-[family-name:var(--font-display)] text-xl text-[#1C1C1C] mb-1.5 leading-snug">
          {property.title}
        </h3>
        <div className="flex items-center gap-1.5 text-sm text-[#1C1C1C]/50 mb-5">
          <MapPin className="w-3.5 h-3.5" />
          {property.location}
        </div>

        <div className="flex items-center justify-between text-sm text-[#1C1C1C]/70 pb-5 mb-5 border-b border-[#1C1C1C]/[0.07]">
          <span className="flex items-center gap-1.5"><Bed className="w-4 h-4 text-[#B68A5A]" /> {property.beds} Beds</span>
          <span className="flex items-center gap-1.5"><Bath className="w-4 h-4 text-[#B68A5A]" /> {property.baths} Baths</span>
          <span className="flex items-center gap-1.5"><Ruler className="w-4 h-4 text-[#B68A5A]" /> {property.sqft}</span>
        </div>

        <div className="flex flex-wrap gap-2 mb-6">
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#FAF9F6] text-[11px] text-[#1C1C1C]/65">
            <ShieldCheck className="w-3.5 h-3.5 text-[#B68A5A]" /> RERA {property.rera}
          </span>
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#FAF9F6] text-[11px] text-[#1C1C1C]/65">
            <CalendarCheck2 className="w-3.5 h-3.5 text-[#B68A5A]" /> {property.possession}
          </span>
        </div>

        <div className="flex gap-2.5">
          <button className="flex-1 bg-[#1C1C1C] hover:bg-[#B68A5A] text-white text-sm font-medium py-3 rounded-xl transition-colors">
            Schedule Visit
          </button>
          <a
            href="https://wa.me/91XXXXXXXXXX"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat on WhatsApp"
            className="w-11 h-11 flex-shrink-0 rounded-xl border border-[#1C1C1C]/10 flex items-center justify-center hover:border-[#B68A5A] hover:text-[#B68A5A] transition-colors text-[#1C1C1C]/70"
          >
            <MessageCircle className="w-4 h-4" />
          </a>
        </div>
      </div>
    </motion.article>
  );
}