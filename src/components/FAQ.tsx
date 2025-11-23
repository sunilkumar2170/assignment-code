"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";

const faqs = [
  { q: "How does 60-minute delivery work?", a: "Your outfit is prepared from nearby micro-warehouses and delivered fresh within the hour..." },
  { q: "What about cleaning & hygiene?", a: "Every piece is professionally dry-cleaned, steamed, and sealed after each use." },
  { q: "What if I damage something?", a: "Accidents happen. Our protection plan covers you." },
  { q: "How long can I keep an outfit?", a: "48 hours standard. Extend anytime from the app." },
];

const FAQ = () => {
  const [open, setOpen] = useState(0);

  return (
    <section className="py-32 px-6 bg-[#0A0E1A]">
      <div className="max-w-4xl mx-auto text-center">
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="text-5xl md:text-6xl font-black text-white"
        >
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-amber-200 to-violet-300">
            Everything You
          </span>
          <br />
          Need to Know
        </motion.h2>

        <div className="mt-16 space-y-6">
          {faqs.map((faq, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl overflow-hidden"
            >
              <button
                onClick={() => setOpen(open === i ? -1 : i)}
                className="w-full px-8 py-6 text-left flex justify-between items-center hover:bg-white/5 transition"
              >
                <span className="text-xl font-medium text-white">{faq.q}</span>
                <motion.div animate={{ rotate: open === i ? 180 : 0 }}>
                  <ChevronDown className="w-6 h-6 text-amber-300" />
                </motion.div>
              </button>
              <AnimatePresence>
                {open === i && (
                  <motion.div
                    initial={{ height: 0 }}
                    animate={{ height: "auto" }}
                    exit={{ height: 0 }}
                    transition={{ duration: 0.4 }}
                  >
                    <div className="px-8 pb-8 text-gray-400 leading-relaxed">
                      {faq.a}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;