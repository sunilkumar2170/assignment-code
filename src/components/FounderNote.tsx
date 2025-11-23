"use client";

import { motion } from "framer-motion";
import { Quote, Sparkles } from "lucide-react";

const FounderNote = () => {
  return (
    <section className="relative py-32 px-6 bg-[#0A0E1A] overflow-hidden">
      {/* Subtle Premium Glows */}
      <div className="absolute inset-0 pointer-events-none">
        <motion.div
          animate={{ x: [0, 100, 0], y: [0, -80, 0] }}
          transition={{ duration: 50, repeat: Infinity, ease: "linear" }}
          className="absolute top-0 left-0 w-[900px] h-[900px] bg-violet-600/20 rounded-full blur-3xl"
        />
        <motion.div
          animate={{ x: [0, -120, 0], y: [0, 100, 0] }}
          transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
          className="absolute bottom-0 right-0 w-[800px] h-[800px] bg-amber-600/10 rounded-full blur-3xl"
        />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto text-center">
        {/* Title */}
        <motion.h2
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
          className="text-5xl md:text-7xl font-black tracking-tight"
        >
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-amber-200 via-violet-300 to-amber-100">
            A Note from Our Founders
          </span>
        </motion.h2>

        {/* Luxury Card */}
        <motion.div
          initial={{ opacity: 0, y: 80 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 1 }}
          viewport={{ once: true }}
          className="mt-20 relative group"
        >
          <div className="absolute -inset-1 bg-gradient-to-r from-amber-500/30 via-violet-500/20 to-transparent rounded-3xl blur-xl opacity-70 group-hover:opacity-100 transition duration-1000" />

          <div className="relative bg-white/4 backdrop-blur-3xl border border-white/10 rounded-3xl p-14 shadow-2xl">
            <Quote className="absolute -top-8 -left-8 w-24 h-24 text-amber-300/30" />

            <p className="text-xl md:text-2xl text-gray-300 leading-relaxed italic font-light">
              “We started PopClozet because every wardrobe should feel limitless.
              <br /><br />
              No more owning 100 pieces you barely wear. Just endless style, delivered fresh, worn once, returned clean — forever.”
            </p>

            <div className="mt-12">
              <p className="text-2xl font-bold text-white">— Viraj Pondkule & Vraj Shah</p>
              <p className="text-amber-200/80 text-lg mt-2 tracking-wider">Founders, PopClozet</p>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          transition={{ delay: 1, duration: 1.5 }}
          viewport={{ once: true }}
          className="mt-16 flex justify-center items-center gap-8"
        >
          <div className="h-px w-48 bg-gradient-to-r from-amber-400 to-transparent" />
          <span className="text-amber-200/60 font-medium tracking-widest">FASHION REDEFINED</span>
          <div className="h-px w-48 bg-gradient-to-l from-violet-400 to-transparent" />
        </motion.div>
      </div>
    </section>
  );
};

export default FounderNote;