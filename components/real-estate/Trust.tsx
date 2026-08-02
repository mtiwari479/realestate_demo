'use client';

import { motion } from 'framer-motion';
import {
  Trophy,
  Home,
  Users,
  ShieldCheck,
  FileCheck2,
  Landmark,
  Sparkles,
  CalendarClock,
  ScrollText,
} from 'lucide-react';

const METRICS = [
  { icon: Trophy, value: '15+ Years', label: 'Trusted real estate expertise in the Trichy market' },
  { icon: Home, value: '2,000+ Sales', label: 'Properties successfully sold to happy families' },
  { icon: Users, value: '5,000+ Clients', label: 'Satisfied customers who found their dream homes' },
];

const BADGES = [
  { icon: ShieldCheck, title: 'RERA Approved', desc: 'Every listing registered and verified' },
  { icon: FileCheck2, title: 'DTCP Approved', desc: 'Full regulatory & planning compliance' },
  { icon: Landmark, title: 'Bank Loan Ready', desc: 'Pre-approved with leading lenders' },
  { icon: ScrollText, title: '100% Legal Documents', desc: 'Clear title, zero encumbrance' },
  { icon: Sparkles, title: 'AI Assisted Search', desc: 'Instant answers, tailored shortlists' },
  { icon: CalendarClock, title: 'Instant Visit Booking', desc: 'Slots confirmed within the hour' },
];

export default function Trust() {
  return (
    <section id="about" className="py-24 px-6 lg:px-10 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-xs tracking-[0.3em] uppercase text-[#B68A5A] mb-3">Why MyRefrence</p>
          <h2 className="font-[family-name:var(--font-display)] text-4xl sm:text-5xl text-[#1C1C1C] tracking-tight">
            Fifteen years of building trust,
            <br className="hidden sm:block" /> one home at a time.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
          {METRICS.map((m, i) => (
            <motion.div
              key={m.value}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className="text-center"
            >
              <div className="w-14 h-14 rounded-full bg-[#FAF9F6] border border-[#1C1C1C]/[0.06] flex items-center justify-center mx-auto mb-5">
                <m.icon className="w-6 h-6 text-[#B68A5A]" />
              </div>
              <h3 className="font-[family-name:var(--font-display)] text-2xl text-[#1C1C1C] mb-2">{m.value}</h3>
              <p className="text-[#1C1C1C]/55 text-sm max-w-[220px] mx-auto font-light">{m.label}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative rounded-[28px] overflow-hidden bg-[#1C1C1C] p-8 sm:p-12"
        >
          <div
            className="absolute inset-0 opacity-[0.06]"
            style={{
              backgroundImage:
                'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)',
              backgroundSize: '48px 48px',
            }}
          />
          <div className="relative grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {BADGES.map((b) => (
              <div
                key={b.title}
                className="flex items-start gap-4 p-5 rounded-2xl bg-white/[0.06] backdrop-blur-md border border-white/10 hover:border-[#B68A5A]/50 transition-colors"
              >
                <span className="flex-shrink-0 w-10 h-10 rounded-full bg-[#B68A5A]/15 flex items-center justify-center">
                  <b.icon className="w-4 h-4 text-[#B68A5A]" />
                </span>
                <div>
                  <h4 className="text-white text-sm font-medium mb-1">{b.title}</h4>
                  <p className="text-white/50 text-xs font-light leading-relaxed">{b.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}