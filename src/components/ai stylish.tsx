"use client";

import { useState } from "react";
import { Sparkles, Send, Loader2 } from "lucide-react";
import { motion } from "framer-motion";

const AIStylist = () => {
  const [prompt, setPrompt] = useState("");
  const [response, setResponse] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!prompt.trim()) return;

    setLoading(true);
    setTimeout(() => {
      setResponse(`Your PopClozet look for "${prompt}":\n\n• Crisp white cotton-linen shirt\n• Tailored beige chinos\n• Italian suede loafers in tan\n• Minimal rose gold watch\n• Subtle cedarwood & bergamot scent\n• Optional: Lightweight navy blazer`);
      setLoading(false);
    }, 1800);
  };

  return (
    <section className="relative py-32 px-6 bg-[#0A0E19] overflow-hidden">
      {/* ULTRA CLEAN & LUXURY BACKGROUND */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Only ONE super soft amber glow – like a $10M startup */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1200px] h-[1200px] bg-amber-500/6 rounded-full blur-3xl" />
        
        {/* Barely visible floating particles */}
        <div className="absolute top-20 left-32 w-[500px] h-[500px] bg-amber-400/3 rounded-full blur-3xl" />
        <div className="absolute bottom-32 right-40 w-[400px] h-[400px] bg-amber-300/2 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto text-center">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2 }}
        >
          <div className="inline-flex items-center gap-3 px-8 py-4 bg-white/4 backdrop-blur-3xl border border-white/8 rounded-full shadow-2xl">
            <Sparkles className="w-6 h-6 text-amber-300" />
            <span className="text-amber-300 font-semibold tracking-widest text-sm uppercase">
              AI Stylist
            </span>
          </div>

          <h2 className="mt-12 text-6xl md:text-8xl font-black text-white leading-none">
            Never Wonder
            <br />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-amber-100 via-amber-200 to-white">
              What to Wear Again
            </span>
          </h2>

          <p className="mt-8 text-xl md:text-2xl text-gray-400 font-light max-w-3xl mx-auto leading-relaxed">
            Just describe your occasion. We’ll style you perfectly — in seconds.
          </p>
        </motion.div>

        {/* Input Form */}
        <motion.form
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 1 }}
          viewport={{ once: true }}
          onSubmit={handleSubmit}
          className="mt-20"
        >
          <div className="relative max-w-3xl mx-auto">
            <input
              type="text"
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="e.g. Client meeting in Delhi, summer, sharp but relaxed"
              className="w-full px-10 py-8 bg-white/4 backdrop-blur-3xl border border-white/10 rounded-3xl text-white text-lg placeholder-gray-500 focus:outline-none focus:border-amber-300/30 focus:bg-white/6 transition-all duration-500 shadow-2xl"
            />

            <button
              type="submit"
              disabled={loading || !prompt.trim()}
              className="absolute right-4 top-1/2 -translate-y-1/2 bg-gradient-to-r from-amber-400 via-amber-300 to-amber-200 text-black font-bold px-12 py-5 rounded-2xl flex items-center gap-3 hover:from-amber-300 hover:to-amber-100 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed shadow-xl"
            >
              {loading ? (
                <>
                  <Loader2 className="w-6 h-6 animate-spin" />
                  Crafting Your Look
                </>
              ) : (
                <>
                  <Send className="w-5 h-5" />
                  Style Me
                </>
              )}
            </button>
          </div>
        </motion.form>

        {/* Response Card */}
        {response && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="mt-20 bg-white/4 backdrop-blur-3xl border border-white/10 rounded-3xl p-14 max-w-4xl mx-auto shadow-2xl"
          >
            <div className="flex items-center gap-4 mb-8">
              <Sparkles className="w-8 h-8 text-amber-300" />
              <h3 className="text-3xl md:text-4xl font-bold text-amber-300">Your Look is Ready</h3>
            </div>

            <p className="text-gray-300 text-lg md:text-xl leading-relaxed whitespace-pre-line font-light">
              {response}
            </p>

            <div className="mt-10 pt-8 border-t border-white/10">
              <p className="text-amber-200/70 text-sm tracking-wider font-medium">
                Delivered in 60 minutes • Fresh & pressed • Return anytime
              </p>
            </div>
          </motion.div>
        )}
      </div>
    </section>
  );
};

export default AIStylist;