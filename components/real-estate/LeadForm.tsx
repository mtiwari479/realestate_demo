'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';

function FloatingInput({
  id,
  label,
  type = 'text',
  value,
  onChange,
  required,
}: {
  id: string;
  label: string;
  type?: string;
  value: string;
  onChange: (v: string) => void;
  required?: boolean;
}) {
  return (
    <div className="relative">
      <input
        id={id}
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder=" "
        required={required}
        className="peer w-full px-4 pt-5 pb-2 rounded-xl bg-white/60 border border-[#1C1C1C]/10 text-[#1C1C1C] text-sm focus:outline-none focus:ring-1 focus:ring-[#B68A5A] focus:border-[#B68A5A] transition-colors"
      />
      <label
        htmlFor={id}
        className="absolute left-4 top-3.5 text-[#1C1C1C]/45 text-sm transition-all
          peer-placeholder-shown:top-3.5 peer-placeholder-shown:text-sm
          peer-focus:top-1.5 peer-focus:text-[10px] peer-focus:tracking-wide peer-focus:text-[#B68A5A]
          peer-[&:not(:placeholder-shown)]:top-1.5 peer-[&:not(:placeholder-shown)]:text-[10px]"
      >
        {label}
      </label>
    </div>
  );
}

export default function LeadForm() {
  const [formData, setFormData] = useState({ name: '', phone: '', budget: '', interest: '' });
  const [showThankYou, setShowThankYou] = useState(false);

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.name && formData.phone) {
      setShowThankYou(true);
      setTimeout(() => {
        setShowThankYou(false);
        setFormData({ name: '', phone: '', budget: '', interest: '' });
      }, 3000);
    }
  };

  return (
    <section id="contact" className="py-24 px-6 lg:px-10 bg-[#FAF9F6]">
      <div className="max-w-xl mx-auto">
        <div className="text-center mb-10">
          <p className="text-xs tracking-[0.3em] uppercase text-[#B68A5A] mb-3">Talk to an Advisor</p>
          <h2 className="font-[family-name:var(--font-display)] text-4xl text-[#1C1C1C] tracking-tight">
            Get an instant callback
          </h2>
          <p className="text-[#1C1C1C]/55 mt-3 font-light">
            Share a few details — a personal advisor will call within the hour.
          </p>
        </div>

        <div className="relative bg-white/72 backdrop-blur-xl border border-white/50 rounded-[28px] shadow-[0_20px_60px_-24px_rgba(28,28,28,0.18)] p-8">
          <AnimatePresence>
            {showThankYou && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 rounded-[28px] bg-white/95 backdrop-blur-md flex flex-col items-center justify-center text-center z-10 px-6"
              >
                <motion.div
                  initial={{ scale: 0.6, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ type: 'spring', stiffness: 260, damping: 18 }}
                >
                  <CheckCircle2 className="w-12 h-12 text-[#B68A5A] mb-4 mx-auto" />
                </motion.div>
                <h3 className="font-[family-name:var(--font-display)] text-xl text-[#1C1C1C] mb-1">Thank you</h3>
                <p className="text-[#1C1C1C]/55 text-sm font-light">Our team will call you shortly.</p>
              </motion.div>
            )}
          </AnimatePresence>

          <form onSubmit={handleFormSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <FloatingInput
                id="name"
                label="Your Name"
                value={formData.name}
                onChange={(v) => setFormData({ ...formData, name: v })}
                required
              />
              <FloatingInput
                id="phone"
                label="Phone Number"
                type="tel"
                value={formData.phone}
                onChange={(v) => setFormData({ ...formData, phone: v })}
                required
              />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <FloatingInput
                id="budget"
                label="Budget (₹ Lakhs)"
                value={formData.budget}
                onChange={(v) => setFormData({ ...formData, budget: v })}
              />
              <div className="relative">
                <select
                  value={formData.interest}
                  onChange={(e) => setFormData({ ...formData, interest: e.target.value })}
                  className="w-full px-4 py-3.5 rounded-xl bg-white/60 border border-[#1C1C1C]/10 text-[#1C1C1C]/80 text-sm focus:outline-none focus:ring-1 focus:ring-[#B68A5A] focus:border-[#B68A5A] transition-colors"
                >
                  <option value="">Property Interest</option>
                  <option value="apartment">Apartment</option>
                  <option value="villa">Villa</option>
                  <option value="commercial">Commercial</option>
                  <option value="plot">Plot</option>
                </select>
              </div>
            </div>
            <button
              type="submit"
              className="w-full bg-[#1C1C1C] hover:bg-[#B68A5A] text-white py-3.5 rounded-xl font-medium text-sm tracking-wide transition-colors"
            >
              Get Instant Callback
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}