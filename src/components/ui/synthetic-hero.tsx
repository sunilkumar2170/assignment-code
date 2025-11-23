import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { BackgroundGradientAnimation } from "@/components/ui/background-gradient-animation";
import { useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { Sparkles, Zap, Star } from "lucide-react";
import { motion } from "framer-motion";

interface CTAButton {
  text: string;
  href: string;
  primary?: boolean;
}

interface SyntheticHeroProps {
  title: string;
  description: string;
  badgeText?: string;
  badgeLabel?: string;
  ctaButtons?: CTAButton[];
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
  ctaButtons,
  showEmailCapture = true,
  emailPlaceholder = "Enter your email to join the future",
  emailButtonText = "Beam Me In",
  heroImage,
  onEmailSubmit,
}: SyntheticHeroProps) => {
  const [email, setEmail] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    try {
      const { error } = await supabase
        .from("email_signups")
        .insert({ email, source: "hero" });

      if (error) throw error;

      onEmailSubmit?.(email);
      toast.success("Transmission Complete", {
        description: "Welcome to the Synthetic Collective ⚡",
        icon: <Zap className="w-5 h-5 text-yellow-400" />,
      });
      setEmail("");
    } catch {
      toast.error("Signal Lost", {
        description: "Try reconnecting to the grid.",
      });
    }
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
      {/* Floating Particles */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-yellow-400 rounded-full opacity-70"
            initial={{ 
              x: Math.random() * window.innerWidth,
              y: -10 
            }}
            animate={{ 
              y: window.innerHeight + 10,
              x: Math.random() * window.innerWidth 
            }}
            transition={{
              duration: Math.random() * 20 + 10,
              repeat: Infinity,
              ease: "linear"
            }}
          />
        ))}
      </div>

      <section className="relative min-h-screen w-full flex items-center justify-center px-4 py-24">
        <div className="container mx-auto max-w-7xl">
          <div className="grid lg:grid-cols-2 gap-16 items-center">

            {/* LEFT: Text & CTA */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease: "easeOut" }}
              className="space-y-8 text-center lg:text-left"
            >
              {/* Badge with Glow */}
              {badgeText && (
                <motion.div
                  animate={{ 
                    textShadow: [
                      "0 0 20px rgba(255,215,0,0.8)",
                      "0 0 40px rgba(255,20,147,0.9)",
                      "0 0 20px rgba(255,215,0,0.8)"
                    ]
                  }}
                  transition={{ duration: 3, repeat: Infinity }}
                >
                  <Badge className="px-6 py-3 text-lg bg-gradient-to-r from-purple-600 to-pink-600 text-white border-0 shadow-2xl">
                    <Sparkles className="w-5 h-5 mr-2 animate-pulse" />
                    {badgeLabel && <span className="font-bold">{badgeLabel}:</span>} {badgeText}
                  </Badge>
                </motion.div>
              )}

              {/* Title with Alien Glitch Effect */}
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black leading-tight">
                <motion.span
                  className="bg-clip-text text-transparent bg-gradient-to-r from-yellow-400 via-pink-500 to-cyan-400 animate-gradient-x"
                  style={{
                    backgroundSize: "200% 200%",
                  }}
                >
                  {title.split("").map((char, i) => (
                    <motion.span
                      key={i}
                      initial={{ opacity: 0, y: 100 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.05 }}
                      className="inline-block"
                    >
                      {char === " " ? "\u00A0" : char}
                    </motion.span>
                  ))}
                </motion.span>
              </h1>

              <p className="text-xl sm:text-2xl text-gray-300 max-w-2xl leading-relaxed opacity-90">
                {description}
              </p>

              {/* Email Capture - Futuristic */}
              {showEmailCapture && (
                <form onSubmit={handleSubmit} className="mt-10 max-w-lg mx-auto lg:mx-0">
                  <div className="flex flex-col sm:flex-row gap-4">
                    <Input
                      type="email"
                      placeholder={emailPlaceholder}
                      value={email}
                      required
                      onChange={(e) => setEmail(e.target.value)}
                      className="h-14 rounded-2xl bg-white/10 backdrop-blur-md border-2 border-cyan-500/50 text-white placeholder-gray-400 focus:ring-4 focus:ring-cyan-400 focus:border-transparent transition-all duration-300 shadow-2xl"
                    />
                    <Button
                      type="submit"
                      className="h-14 px-10 rounded-2xl bg-gradient-to-r from-yellow-500 to-pink-500 text-black font-bold text-lg shadow-2xl hover:scale-105 hover:shadow-cyan-500/50 transition-all duration-300 relative overflow-hidden group"
                    >
                      <span className="relative z-10 flex items-center gap-2">
                        {emailButtonText} <Zap className="w-5 h-5" />
                      </span>
                      <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-20 transition-opacity" />
                    </Button>
                  </div>
                </form>
              )}

              {/* Stats with Alien Glow */}
              <div className="flex flex-wrap justify-center lg:justify-start gap-10 mt-16">
                {["100k+", "Synthetic Souls", "10M+", "Neural Fits", "24/7", "Uptime"].map((stat, i) => (
                  i % 2 === 0 && (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, scale: 0.5 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: i * 0.3 }}
                      className="text-center"
                    >
                      <h2 className="text-4xl font-bold text-cyan-400 glow">{stat}</h2>
                      <p className="text-gray-400 mt-1">{["Synthetic Souls", "Neural Fits", "Uptime"][i / 2]}</p>
                    </motion.div>
                  )
                ))}
              </div>
            </motion.div>

            {/* RIGHT: Hero Image with Hologram Effect */}
            {heroImage && (
              <motion.div
                initial={{ opacity: 0, scale: 0.8, rotateY: 30 }}
                animate={{ opacity: 1, scale: 1, rotateY: 0 }}
                transition={{ duration: 1.5, ease: "easeOut" }}
                className="relative"
              >
                <div className="relative group">
                  <div className="absolute -inset-4 bg-gradient-to-r from-purple-600 via-pink-600 to-cyan-600 rounded-3xl blur-3xl opacity-70 group-hover:opacity-100 transition duration-1000"></div>
                  <div className="relative rounded-3xl overflow-hidden shadow-5xl border-4 border-cyan-500/50">
                    <img
                      src={heroImage}
                      alt="Synthetic Fashion"
                      className="w-full h-auto object-cover transition-all duration-1000 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                    <div className="absolute bottom-8 left-8 text-white">
                      <p className="text-3xl font-bold tracking-wider">SYNTHTC.25</p>
                      <p className="text-sm opacity-80">Neural Couture Division</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </div>
        </div>

        {/* Bottom Floating Tag */}
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 text-center"
        >
          <p className="text-gray-400 text-sm tracking-widest">
            <Star className="inline w-4 h-4 text-yellow-400" /> POWERED BY NEURAL FABRIC TECHNOLOGY <Star className="inline w-4 h-4 text-yellow-400" />
          </p>
        </motion.div>
      </section>

      <style jsx>{`
        @keyframes gradient-x {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
        .animate-gradient-x {
          animation: gradient-x 8s ease infinite;
        }
        .glow {
          text-shadow: 0 0 20px rgba(0,255,255,0.8);
        }
      `}</style>
    </BackgroundGradientAnimation>
  );
};

export default SyntheticHero;