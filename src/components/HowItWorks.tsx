"use client";

import { Shirt, Sparkles, Clock, RotateCcw } from "lucide-react";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

const steps = [
  { icon: Shirt, title: "Pick Your Vibe", description: "Browse 50,000+ premium outfits — from street to red carpet." },
  { icon: Sparkles, title: "AI Finds Your Fit", description: "Neural scan in seconds. Zero wrong sizes. Ever." },
  { icon: Clock, title: "60-Min Lightning Drop", description: "Delivered fresh, steamed & styled — before your plans change." },
  { icon: RotateCcw, title: "Wear. Return. Repeat.", description: "Live it. Drop it. We clean, repair, recycle — forever." },
];

export default function HowItWorks() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="relative py-32 overflow-hidden bg-[#0A0E19]">
      {/* Subtle Luxury Glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1300px] h-[1300px] bg-amber-400/6 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 text-center">
        <motion.h2
          initial={{ opacity: 0, y: 60 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1.2 }}
          className="text-6xl md:text-8xl font-black leading-tight"
        >
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-amber-200 via-amber-100 to-white">
            How PopClozet
          </span>
          <br className="md:hidden" />
          <span className="text-white"> Reinvented Fashion</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.6 }}
          className="mt-8 text-xl md:text-2xl text-slate-400 max-w-4xl mx-auto font-light"
        >
          We didn’t make renting easier. <span className="text-amber-300 font-medium">We made owning obsolete.</span>
        </motion.p>

        <div className="mt-28 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {steps.map((step, i) => {
            const Icon = step.icon;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 80 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: i * 0.2 }}
                whileHover={{ y: -12 }}
                className="group relative"
              >
                <div className="absolute -inset-1 bg-gradient-to-r from-amber-500/30 to-transparent rounded-3xl blur-xl opacity-60 group-hover:opacity-90 transition" />
                <div className="relative bg-white/4 backdrop-blur-3xl border border-white/10 rounded-3xl p-10 h-full">
                  <div className="absolute -top-6 -left-6 w-16 h-16 bg-gradient-to-br from-amber-400 to-amber-300 rounded-full flex items-center justify-center text-2xl font-black text-black shadow-xl">
                    0{i + 1}
                  </div>
                  <div className="w-24 h-24 mx-auto rounded-3xl bg-gradient-to-br from-amber-400 to-amber-300 p-6 shadow-2xl">
                    <Icon className="w-full h-full text-black" strokeWidth={2.5} />
                  </div>
                  <h3 className="mt-10 text-2xl font-bold text-white group-hover:text-amber-300 transition">
                    {step.title}
                  </h3>
                  <p className="mt-4 text-slate-400 text-lg leading-relaxed">{step.description}</p>
                </div>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          initial={{ scaleX: 0 }}
          animate={isInView ? { scaleX: 1 } : {}}
          transition={{ delay: 1.2, duration: 1.5 }}
          className="mt-28 flex items-center justify-center gap-10"
        >
          <div className="h-px w-48 bg-gradient-to-r from-amber-400 to-transparent" />
          <p className="text-xl font-medium text-amber-200/70 tracking-widest">FASHION IS NOW A SUBSCRIPTION</p>
          <div className="h-px w-48 bg-gradient-to-l from-amber-400 to-transparent" />
        </motion.div>
      </div>
    </section>
  );
}