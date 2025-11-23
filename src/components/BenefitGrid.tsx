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
    <section className="relative py-32 px-6 bg-gradient-to-b from-neutral-50 to-white overflow-hidden">
      {/* Soft Floating Orbs */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 w-96 h-96 bg-orange-300/30 rounded-full blur-3xl -translate-x-1/2 translate-y-1/4" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-300/30 rounded-full blur-3xl translate-x-1/3 -translate-y-1/3" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
        >
          <h2 className="text-5xl md:text-7xl font-black tracking-tight">
            Why PopClozet is <br />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-purple-600 to-blue-600">
              Future of Fashion
            </span>
          </h2>
          <p className="mt-6 text-xl text-gray-600 max-w-3xl mx-auto font-light">
            A smarter way to look amazing—without the clutter, cost or effort.
          </p>
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            transition={{ duration: 1.2, ease: "easeOut" }}
            viewport={{ once: true }}
            className="h-1 w-32 bg-gradient-to-r from-purple-600 to-blue-600 mx-auto mt-8 rounded-full"
          />
        </motion.div>

        <div className="mt-24 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {benefits.map((item, i) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 80 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.2, duration: 0.8 }}
                viewport={{ once: true }}
                whileHover={{ y: -12, scale: 1.05 }}
                className="group relative bg-white/70 backdrop-blur-2xl border border-gray-200/50 rounded-3xl p-10 shadow-xl hover:shadow-2xl transition-all duration-500"
              >
                <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-purple-500/10 to-blue-500/10 opacity-0 group-hover:opacity-100 blur-3xl transition-opacity" />

                <div className="relative w-20 h-20 mx-auto bg-gradient-to-br from-purple-500 to-blue-600 rounded-2xl p-5 shadow-xl">
                  <Icon className="w-full h-full text-white" />
                </div>

                <h3 className="mt-8 text-2xl font-bold text-gray-900 group-hover:text-purple-600 transition-colors">
                  {item.title}
                </h3>
                <p className="mt-4 text-gray-600 leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default BenefitGrid;