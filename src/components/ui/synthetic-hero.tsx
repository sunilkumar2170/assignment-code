"use client";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { BackgroundGradientAnimation } from "@/components/ui/background-gradient-animation";
import { useState } from "react";
import { toast } from "sonner";
import { Sparkles, Zap } from "lucide-react";
import { motion } from "framer-motion";

interface SyntheticHeroProps {
  title: string;
  description: string;
  badgeText?: string;
  badgeLabel?: string;
  showEmailCapture?: boolean;
  emailPlaceholder?: string;
  emailButtonText?: string;
  heroImage?: string;
  onEmailSubmit?: (email: string) => void;
}

const SyntheticHero = ({
  title,
  description,
  badgeText,
  badgeLabel,
  showEmailCapture = true,
  emailPlaceholder = "Enter your email",
  emailButtonText = "Unlock My Closet",
  heroImage,
  onEmailSubmit,
}: SyntheticHeroProps) => {
  const [email, setEmail] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.includes("@")) {
      toast.error("Valid email daal bhai");
      return;
    }
    onEmailSubmit?.(email);
    toast.success("Welcome to PopClozet!", {
      description: "You're on the waitlist. Get ready for endless style.",
    });
    setEmail("");
  };

  return (
    <BackgroundGradientAnimation
      gradientBackgroundStart="rgb(10,10,30)"
      gradientBackgroundEnd="rgb(5,5,20)"
      firstColor="180,100,255"
      secondColor="100,200,255"
      thirdColor="255,215,0"
      fourthColor="255,20,147"
      fifthColor="0,255,255"
      pointerColor="255,215,0"
      size="100%"
      blendingValue="overlay"
      interactive={true}
      className="min-h-screen relative overflow-hidden"
    >
      <section className="relative min-h-screen flex items-center justify-center px-6 py-20">
        <div className="container mx-auto max-w-7xl">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* LEFT: Text & CTA */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-center lg:text-left space-y-8"
            >
              {/* Badge */}
              {badgeText && (
                <Badge className="px-6 py-3 text-sm md:text-lg bg-gradient-to-r from-purple-600 to-pink-600 text-white border-0 shadow-2xl">
                  <Sparkles className="w-5 h-5 mr-2" />
                  {badgeLabel}: {badgeText}
                </Badge>
              )}

              {/* Title */}
              <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black leading-tight">
                <span className="bg-clip-text text-transparent bg-gradient-to-r from-amber-200 via-amber-100 to-white">
                  {title}
                </span>
              </h1>

              <p className="text-lg md:text-xl lg:text-2xl text-slate-300 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
                {description}
              </p>

              {/* Email Capture */}
              {showEmailCapture && (
                <form onSubmit={handleSubmit} className="mt-10 max-w-md mx-auto lg:mx-0">
                  <div className="flex flex-col sm:flex-row gap-4">
                    <Input
                      type="email"
                      placeholder={emailPlaceholder}
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                      className="h-14 px-6 bg-white/10 backdrop-blur-xl border border-white/20 text-white placeholder-slate-400 focus:border-amber-300/50 transition-all rounded-2xl"
                    />
                    <Button
                      type="submit"
                      className="h-14 px-8 bg-gradient-to-r from-amber-400 to-amber-300 text-black font-bold rounded-2xl hover:from-amber-300 hover:to-amber-200 transition-all shadow-xl"
                    >
                      {emailButtonText} <Zap className="ml-2 w-5 h-5" />
                    </Button>
                  </div>
                </form>
              )}

              {/* Stats */}
              <div className="flex flex-wrap justify-center lg:justify-start gap-8 mt-16 text-center">
                {["100K+", "10M+", "24/7"].map((stat, i) => (
                  <div key={i}>
                    <h3 className="text-3xl md:text-4xl font-bold text-cyan-400">{stat}</h3>
                    <p className="text-slate-400 text-sm mt-1">
                      {["Outfits Rented", "Happy Users", "Delivery"][i]}
                    </p>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* RIGHT: Hero Image – Fully Responsive */}
            {heroImage && (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1 }}
                className="relative"
              >
                <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-white/10">
                  <img
                    src={heroImage}
                    alt="PopClozet Fashion"
                    className="w-full h-auto object-cover max-h-[500px] lg:max-h-none"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                  <div className="absolute bottom-6 left-6 text-white">
                    <p className="text-2xl md:text-3xl font-bold">POPCLOZET '25</p>
                    <p className="text-sm opacity-80">Endless Style. Zero Ownership.</p>
                  </div>
                </div>
              </motion.div>
            )}
          </div>
        </div>
      </section>
    </BackgroundGradientAnimation>
  );
};

export default SyntheticHero;