'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { MessageCircle, Send, X } from 'lucide-react';

interface ChatMessage {
  role: 'user' | 'bot';
  text: string;
}

const SUGGESTED = ['Pricing?', 'Is it RERA approved?', 'Book a site visit', 'Payment plans'];

const RESPONSES: Record<string, string> = {
  price:
    '💰 Our premium properties range from ₹45 lakhs to ₹2 crores. Most popular range is ₹75–90 lakhs. Would you like property-specific pricing?',
  rera: '✅ All our properties are DTCP & RERA approved. Your investment is fully secure & compliant with all regulations.',
  visit: '📅 You can schedule a site visit anytime! Would you like us to arrange one today? Just share your preferred date & time.',
  hello: '👋 Great to connect with you! Are you looking for apartments, villas, or commercial spaces?',
  payment: '💳 We offer flexible payment plans with 20–30% down payment options and easy EMI schemes for bank-approved buyers.',
  location: '📍 Our properties are in prime locations across Trichy — Cantonment, Manakondanpalayam, and upcoming projects in East Trichy.',
};

export default function ChatWidget() {
  const [chatOpen, setChatOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: 'bot', text: "Hi! I'm the MyRefrence AI Assistant. How can I help you find your dream home?" },
  ]);
  const [chatInput, setChatInput] = useState('');
  const [typing, setTyping] = useState(false);

  const respond = (input: string) => {
    setTyping(true);
    setTimeout(() => {
      let reply =
        '👍 Thanks for your interest! Could you provide more details or ask about pricing, site visits, or legal compliance?';
      for (const [key, value] of Object.entries(RESPONSES)) {
        if (input.toLowerCase().includes(key)) {
          reply = value;
          break;
        }
      }
      setMessages((prev) => [...prev, { role: 'bot', text: reply }]);
      setTyping(false);
    }, 600);
  };

  const handleChatSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim()) return;
    setMessages((prev) => [...prev, { role: 'user', text: chatInput }]);
    respond(chatInput);
    setChatInput('');
  };

  const handleSuggested = (q: string) => {
    setMessages((prev) => [...prev, { role: 'user', text: q }]);
    respond(q);
  };

  return (
    <>
      <AnimatePresence>
        {!chatOpen && (
          <motion.button
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setChatOpen(true)}
            className="fixed bottom-6 right-6 bg-[#1C1C1C] hover:bg-[#B68A5A] text-white rounded-full p-4 shadow-[0_12px_32px_-10px_rgba(28,28,28,0.5)] z-40 transition-colors"
            aria-label="Open chat"
          >
            <MessageCircle className="w-6 h-6" />
            <span className="absolute top-0.5 right-0.5 w-2.5 h-2.5 rounded-full bg-[#B68A5A] ring-2 ring-white" />
          </motion.button>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {chatOpen && (
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.96 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="fixed bottom-6 right-6 w-[22rem] max-w-[calc(100vw-2rem)] h-[28rem] bg-white/85 backdrop-blur-xl rounded-[24px] shadow-[0_24px_70px_-20px_rgba(28,28,28,0.4)] z-40 flex flex-col border border-white/50 overflow-hidden">
            <div className="bg-[#1C1C1C] text-white p-4 flex justify-between items-center">
              <div>
                <h3 className="font-medium text-sm flex items-center gap-2">
                  MyRefrence Assistant
                  <span className="w-1.5 h-1.5 rounded-full bg-[#4ADE80]" />
                </h3>
                <p className="text-[11px] text-white/50">Online · replies instantly</p>
              </div>
              <button
                onClick={() => setChatOpen(false)}
                className="hover:bg-white/10 rounded-full p-1.5 transition-colors"
                aria-label="Close chat"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              {messages.map((msg, idx) => (
                <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div
                    className={`max-w-[80%] px-4 py-2.5 rounded-2xl text-sm leading-relaxed ${
                      msg.role === 'user'
                        ? 'bg-[#B68A5A] text-white rounded-br-sm'
                        : 'bg-[#FAF9F6] text-[#1C1C1C] rounded-bl-sm'
                    }`}
                  >
                    {msg.text}
                  </div>
                </div>
              ))}
              {typing && (
                <div className="flex justify-start">
                  <div className="bg-[#FAF9F6] px-4 py-3 rounded-2xl rounded-bl-sm flex gap-1">
                    {[0, 1, 2].map((d) => (
                      <motion.span
                        key={d}
                        className="w-1.5 h-1.5 rounded-full bg-[#1C1C1C]/40"
                        animate={{ y: [0, -4, 0] }}
                        transition={{ duration: 0.6, repeat: Infinity, delay: d * 0.15 }}
                      />
                    ))}
                  </div>
                </div>
              )}
            </div>

            {messages.length < 3 && (
              <div className="px-4 pb-2 flex flex-wrap gap-2">
                {SUGGESTED.map((q) => (
                  <button
                    key={q}
                    onClick={() => handleSuggested(q)}
                    className="text-[11px] px-3 py-1.5 rounded-full border border-[#1C1C1C]/10 text-[#1C1C1C]/60 hover:border-[#B68A5A] hover:text-[#B68A5A] transition-colors"
                  >
                    {q}
                  </button>
                ))}
              </div>
            )}

            <form onSubmit={handleChatSubmit} className="border-t border-[#1C1C1C]/[0.06] p-3 flex gap-2">
              <input
                type="text"
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                placeholder="Ask about properties..."
                className="flex-1 px-3.5 py-2.5 rounded-full border border-[#1C1C1C]/10 bg-white text-[#1C1C1C] text-sm placeholder:text-[#1C1C1C]/35 focus:outline-none focus:ring-1 focus:ring-[#B68A5A]"
              />
              <button
                type="submit"
                className="bg-[#1C1C1C] hover:bg-[#B68A5A] text-white rounded-full p-2.5 transition-colors flex-shrink-0"
                aria-label="Send message"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}