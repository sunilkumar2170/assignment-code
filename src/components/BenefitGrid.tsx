"use client";

import { motion } from "framer-motion";
import { Sparkles, Shirt, Clock, Leaf } from "lucide-react";

const benefits = [
  { icon: Sparkles, title: "Event-Ready Pop Looks", description: "Stylist-curated outfits for dates, parties & fests—delivered instantly whenever you need them." },
  { icon: Shirt, title: "Mix, Match & Express", description: "Choose from thousands of tops, jackets & unique pieces to create your exact vibe." },
  { icon: Clock, title: "Delivered in 60 Minutes", description: "Your outfit arrives fresh, clean & ready to wear—faster than ordering food." },
  { icon: Leaf, title: "Smart & Sustainable", description: "Look amazing for 10–15% of retail price. We handle cleaning & returns for free." },
];

const BenefitGrid = () => {
  return (
    <section className="relative py-24 px-6 bg-[#0A0E19] overflow-hidden">
      {/* Subtle Glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[1000px] bg-amber-400/5 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="space-y-6"
        >
          <h2 className="text-5xl sm:text-6xl md:text-7xl font-black leading-tight">
            Why PopClozet is<br />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-amber-200 to-amber-100">
              Future of Fashion
            </span>
          </h2>
          <p className="text-xl text-slate-400 max-w-3xl mx-auto">
            A smarter way to look amazing—without the clutter, cost or effort.
          </p>
        </motion.div>

        <div className="mt-20 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {benefits.map((item, i) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.15 }}
                viewport={{ once: true }}
                whileHover={{ y: -10 }}
                className="group relative"
              >
                <div className="absolute -inset-2 bg-gradient-to-br from-amber-500/20 to-transparent rounded-3xl blur-xl opacity-0 group-hover:opacity-100 transition" />
                <div className="relative bg-white/4 backdrop-blur-3xl border border-white/10 rounded-3xl p-8 h-full text-center">
                  <div className="w-20 h-20 mx-auto bg-gradient-to-br from-amber-400 to-amber-300 rounded-2xl p-4 shadow-xl">
                    <Icon className="w-full h-full text-black" />
                  </div>
                  <h3 className="mt-6 text-xl md:text-2xl font-bold text-white group-hover:text-amber-300 transition">
                    {item.title}
                  </h3>
                  <p className="mt-4 text-slate-400 text-sm md:text-base leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default BenefitGrid;