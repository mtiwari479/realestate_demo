'use client';

import { MessageCircle, Home } from 'lucide-react';

function FacebookIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
      <path d="M13.5 21v-8.2h2.75l.41-3.2H13.5V7.4c0-.93.26-1.56 1.6-1.56h1.7V2.98A22.6 22.6 0 0 0 14.4 2.8c-2.5 0-4.2 1.53-4.2 4.33v2.47H7.44v3.2H10.2V21h3.3Z" />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-4 h-4">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.2" cy="6.8" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

export default function Footer() {
  return (
    <footer className="bg-[#1C1C1C] text-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 pt-20 pb-10">
        <div className="grid grid-cols-1 lg:grid-cols-[1.3fr_1fr_1fr_1.2fr] gap-12 mb-16">
          <div>
            <div className="flex items-center gap-2.5 mb-4">
              <span className="flex items-center justify-center w-9 h-9 rounded-full border border-white/15">
                <Home className="w-4 h-4" />
              </span>
              <span className="font-[family-name:var(--font-display)] text-lg">MyRefrence</span>
            </div>
            <p className="text-white/45 text-sm font-light leading-relaxed max-w-xs mb-4">
              Premium real estate solutions for Trichy — every listing RERA and DTCP compliant.
            </p>
            <p className="text-[10px] tracking-[0.2em] uppercase text-[#B68A5A]">10.79°N · 78.70°E · Trichy</p>
          </div>

          <div>
            <h4 className="text-sm font-medium mb-5 text-white/80">Explore</h4>
            <ul className="space-y-3 text-sm text-white/45 font-light">
              <li><a href="#properties" className="hover:text-white transition-colors">Properties</a></li>
              <li><a href="#about" className="hover:text-white transition-colors">About Us</a></li>
              <li><a href="#testimonials" className="hover:text-white transition-colors">Testimonials</a></li>
              <li><a href="#contact" className="hover:text-white transition-colors">Contact</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-medium mb-5 text-white/80">Contact</h4>
            <ul className="space-y-3 text-sm text-white/45 font-light">
              <li>+91 XXX XXX XXXX</li>
              <li>hello@myrefrence.com</li>
              <li>Cantonment, Trichy, TN</li>
            </ul>
            <div className="flex gap-3 mt-5">
              <a href="#" aria-label="Facebook" className="w-9 h-9 rounded-full border border-white/15 flex items-center justify-center hover:border-[#B68A5A] hover:text-[#B68A5A] transition-colors">
                <FacebookIcon />
              </a>
              <a href="#" aria-label="Instagram" className="w-9 h-9 rounded-full border border-white/15 flex items-center justify-center hover:border-[#B68A5A] hover:text-[#B68A5A] transition-colors">
                <InstagramIcon />
              </a>
              <a href="#" aria-label="WhatsApp" className="w-9 h-9 rounded-full border border-white/15 flex items-center justify-center hover:border-[#B68A5A] hover:text-[#B68A5A] transition-colors">
                <MessageCircle className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-sm font-medium mb-5 text-white/80">Stay Updated</h4>
            <p className="text-white/45 text-sm font-light mb-4">New listings, straight to your inbox — no spam.</p>
            <form className="flex gap-2" onSubmit={(e) => e.preventDefault()}>
              <input
                type="email"
                placeholder="Your email"
                className="flex-1 px-4 py-2.5 rounded-full bg-white/[0.06] border border-white/15 text-sm placeholder:text-white/30 focus:outline-none focus:ring-1 focus:ring-[#B68A5A]"
              />
              <button className="px-5 py-2.5 rounded-full bg-[#B68A5A] hover:bg-[#9c7449] text-white text-sm font-medium transition-colors">
                Join
              </button>
            </form>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col sm:flex-row justify-between items-center gap-3 text-white/35 text-xs">
          <p>© 2026 MyRefrence. All rights reserved.</p>
          <p>RERA Reg: TN/REG/2023/XXXX</p>
        </div>
      </div>
    </footer>
  );
}