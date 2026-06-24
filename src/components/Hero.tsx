import React from "react";
import { Star, ShieldCheck, Award, Dumbbell, ArrowRight } from "lucide-react";
import { motion } from "motion/react";

interface HeroProps {
  accentColor: "lime" | "orange";
  isDarkMode: boolean;
  onOpenTrialModal: () => void;
  onJoinClick: () => void;
}

export default function Hero({
  accentColor,
  isDarkMode,
  onOpenTrialModal,
  onJoinClick,
}: HeroProps) {
  const accentHex = accentColor === "lime" ? "#C6FF00" : "#FF6B00";
  const glowClass = accentColor === "lime" ? "glow-hover-lime" : "glow-hover-orange";

  const stats = [
    { value: "158+", label: "Verified 5★ Reviews", icon: Star, color: "text-amber-400" },
    { value: "5.0", label: "Google Rating", icon: ShieldCheck, color: "text-emerald-500" },
    { value: "100%", label: "Certified Elite Trainers", icon: Award, color: "text-sky-400" },
    { value: "12,000+", label: "Sq. Ft. Premium Arena", icon: Dumbbell, color: "text-pink-500" },
  ];

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      
      {/* Background Image with Dark Vignette */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1920&q=80"
          alt="Premium Gym Environment"
          className="w-full h-full object-cover scale-105 filter brightness-[0.3] contrast-[1.1] transition-transform duration-1000"
          referrerPolicy="no-referrer"
        />
        {/* Gradients to fade smoothly to matte-black background */}
        <div className="absolute inset-0 bg-gradient-to-t from-matte-black via-matte-black/40 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-matte-black via-transparent to-matte-black/50" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-16 lg:py-24 flex flex-col md:justify-center">
        <div className="max-w-4xl">
          
          {/* Tagline Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-block px-4 py-2 border text-[10px] uppercase tracking-[0.3em] mb-6 font-bold font-sans rounded-none"
            style={{
              borderColor: accentHex,
              color: accentHex,
              backgroundColor: `${accentHex}08`
            }}
          >
            BATHINDA'S PREMIER FITNESS SANCTUARY
          </motion.div>

          {/* Main Title */}
          <motion.h1
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="font-display text-[50px] sm:text-[76px] lg:text-[90px] font-black uppercase tracking-tighter leading-[0.85] italic text-white"
          >
            TRANSFORM<br />
            YOUR <span className="stroke-text">BODY.</span><br />
            ELEVATE <span style={{ color: accentHex }}>MIND.</span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mt-6 font-sans text-base sm:text-lg font-light leading-relaxed max-w-2xl text-white/60"
          >
            Experience bathinda's only high-end performance sanctuary. Precision coaching, world-class bio-mechanics equipment, and a culture of absolute discipline.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="mt-10 flex flex-col sm:flex-row items-stretch sm:items-center gap-4"
          >
            <button
              onClick={onOpenTrialModal}
              className="font-sans font-extrabold text-[11px] uppercase tracking-[0.2em] px-10 py-5 rounded-none shadow-2xl transition-transform duration-200 active:scale-95 flex items-center justify-center gap-2 cursor-pointer"
              style={{
                backgroundColor: accentHex,
                color: "#111111",
              }}
            >
              <span>Book Trial</span>
              <ArrowRight className="w-3.5 h-3.5 text-[#111111]" />
            </button>

            <button
              onClick={onJoinClick}
              className="font-sans font-extrabold text-[11px] uppercase tracking-[0.2em] px-10 py-5 rounded-none border transition-all duration-300 hover:bg-white/10 flex items-center justify-center cursor-pointer bg-transparent border-white/20 text-white"
            >
              <span>View Membership</span>
            </button>
          </motion.div>

        </div>

        {/* Floating Stats Board */}
        <div className="mt-16 lg:mt-24">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-0 bg-[#111111]/70 backdrop-blur-md border border-white/10 rounded-none"
          >
            {stats.map((stat, i) => {
              const IconComp = stat.icon;
              return (
                <div key={i} className="flex flex-col space-y-2 p-6 sm:p-8 border-collapse border-r border-[#ffffff]/10 last:border-r-0 max-sm:border-b max-sm:nth-2:border-b-0 max-sm:nth-3:border-r-0">
                  <div className="flex items-center space-x-2">
                    <IconComp className="w-4 h-4" style={{ color: accentHex }} />
                    <span className="font-display text-3xl sm:text-4xl text-white font-italic font-black tracking-tight italic">
                      {stat.value}
                    </span>
                  </div>
                  <span className="font-sans text-[9px] font-bold text-white/50 uppercase tracking-[0.15em]">
                    {stat.label}
                  </span>
                </div>
              );
            })}
          </motion.div>
        </div>

      </div>

      {/* Elegant Bottom Subtle Gradient transition bar */}
      <div className="absolute bottom-0 left-0 w-full h-24 bg-gradient-to-t from-matte-black to-transparent pointer-events-none" />
    </section>
  );
}
