"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";

const FinalCTA = () => {
  const [email, setEmail] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!email) return;

    const { error } = await supabase.from("email_signups").insert({
      email,
      source: "cta",
    });

    if (error) {
      toast.error("Something went wrong.");
    } else {
      toast.success("You're on the list!");
      setEmail("");
    }
  };

  return (
    <section className="relative py-28 bg-gradient-to-b from-[#0C1120] to-[#0A0F1A] text-white overflow-hidden">

      {/* Glow */}
      <div className="absolute inset-0 opacity-30">
        <div className="w-[700px] h-[700px] bg-blue-600/20 blur-[200px] rounded-full absolute top-10 left-1/2 -translate-x-1/2"></div>
      </div>

      <div className="relative z-10 text-center max-w-3xl mx-auto px-6">
        <h2 className="text-4xl md:text-5xl font-bold font-serif">
          Ready to Unlock Your Endless Closet?
        </h2>

        <p className="text-lg text-slate-300 mt-4">
          Get 50% off on launch. Be the first to access PopClozet.
        </p>

        <form onSubmit={handleSubmit} className="mt-8 max-w-xl mx-auto">
          <div className="flex flex-col sm:flex-row gap-4">
            <Input
              type="email"
              placeholder="Enter your email"
              className="bg-white/10 border-white/10 text-white placeholder-slate-300"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <Button className="bg-blue-600 hover:bg-blue-500 text-white">
              Join Now
            </Button>
          </div>
        </form>
      </div>
    </section>
  );
};

export default FinalCTA;
