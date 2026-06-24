import React from "react";
import { Star, MessageSquareCode, HeartHandshake, ShieldCheck } from "lucide-react";
import { TESTIMONIALS } from "../data";

interface TestimonialsProps {
  accentColor: "lime" | "orange";
  isDarkMode: boolean;
}

export default function Testimonials({ accentColor, isDarkMode }: TestimonialsProps) {
  const accentHex = accentColor === "lime" ? "#C6FF00" : "#FF6B00";

  return (
    <section id="testimonials" className={`py-24 transition-colors duration-300 ${
      isDarkMode ? "bg-[#0b0b0b] text-white" : "bg-gray-50 text-matte-black"
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Grid Header info */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-16">
          <div className="lg:col-span-8">
            <span 
              className="font-sans font-extrabold text-xs tracking-widest uppercase block mb-3"
              style={{ color: accentHex }}
            >
              COMMUNITY VOICE
            </span>
            <h2 className="font-display text-4xl sm:text-5xl uppercase leading-tight">
              VERIFIED 5-STAR ATHLETIC FEEDBACK
            </h2>
            <p className={`font-sans text-sm font-light mt-3 ${
              isDarkMode ? "text-soft-gray" : "text-gray-600"
            }`}>
              See why high-performance training seekers, wellness practitioners, and seasoned powerlifters rate Body Balance Club as the #1 elite unisex fitness center in Bathinda.
            </p>
          </div>

          {/* rating billboard (4 Cols) */}
          <div className="lg:col-span-4">
            <div className={`p-6 rounded-none border text-center relative overflow-hidden flex flex-col justify-center items-center ${
              isDarkMode ? "bg-[#111111] border-white/10" : "bg-white border-black/5 shadow-sm"
            }`}>
              {/* background decoration circle */}
              <div 
                className="absolute w-24 h-24 rounded-full blur-2xl opacity-15 pointer-events-none -z-0"
                style={{ backgroundColor: accentHex }}
              />

              <span className="font-display text-7xl font-bold leading-none z-10 text-white flex items-center justify-center">
                5.0
              </span>
              
              <div className="flex items-center space-x-1 justify-center mt-2.5 z-10">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-amber-400 text-amber-400" />
                ))}
              </div>

              <p className={`font-sans text-xs uppercase tracking-widest font-bold mt-4 z-10 ${
                isDarkMode ? "text-gray-300" : "text-gray-700"
              }`}>
                Google Verified Score
              </p>
              <span className="font-sans text-[10px] text-neutral-400 font-light mt-1 block">
                Based on 158+ customer ratings
              </span>
            </div>
          </div>
        </div>

        {/* Floating Testimonial cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((testimonial) => (
            <div 
              key={testimonial.id}
              className={`p-8 rounded-none border flex flex-col justify-between transition-transform duration-300 hover:-translate-y-2 relative group ${
                isDarkMode 
                  ? "bg-white/5 border-white/10 hover:border-white/20" 
                  : "bg-white border-black/5 hover:border-black/10 shadow-sm hover:shadow-md"
              }`}
            >
              {/* Quote dynamic decorative back icon */}
              <div className="absolute top-6 right-6 opacity-[0.03] group-hover:opacity-[0.06] transition-opacity">
                <MessageSquareCode className="w-16 h-16 text-white" />
              </div>

              <div>
                <div className="flex items-center space-x-1.5 mb-5">
                  {[...Array(testimonial.rating)].map((_, idx) => (
                    <Star key={idx} className="w-4 h-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>

                <p className={`font-sans text-xs leading-relaxed font-light italic ${
                  isDarkMode ? "text-white/80" : "text-gray-700"
                }`}>
                  "{testimonial.text}"
                </p>
              </div>

              {/* Author Row */}
              <div className={`mt-8 pt-5 border-t flex items-center justify-between ${
                isDarkMode ? "border-white/10" : "border-black/10"
              }`}>
                <div>
                  <h4 className={`font-sans font-bold text-xs tracking-wide ${
                    isDarkMode ? "text-white" : "text-black"
                  }`}>
                    {testimonial.name}
                  </h4>
                  <p className="font-sans text-[10px] text-neutral-400">
                    {testimonial.role}
                  </p>
                </div>

                {/* Tag Highlight Badge */}
                <span 
                  className="font-sans text-[8px] font-bold tracking-wider px-2 py-1 rounded-none uppercase"
                  style={{
                    backgroundColor: `${accentHex}10`,
                    color: accentHex,
                    border: `1px solid ${accentHex}20`
                  }}
                >
                  {testimonial.tag}
                </span>
              </div>

            </div>
          ))}
        </div>

        {/* Feature highlight bar */}
        <div className={`mt-16 p-8 rounded-none border flex flex-col md:flex-row items-center justify-around gap-6 ${
          isDarkMode ? "bg-[#111111] border-white/10" : "bg-gray-100 border-black/5"
        }`}>
          <div className="flex items-center space-x-3">
            <HeartHandshake className="w-6 h-6 text-emerald-400" />
            <span className={`font-sans text-sm font-semibold tracking-wide ${
              isDarkMode ? "text-neutral-300" : "text-neutral-700"
            }`}>
              Unisex Friendly Atmosphere
            </span>
          </div>

          <div className="h-[20px] w-[1px] bg-white/10 hidden md:block" />

          <div className="flex items-center space-x-3">
            <ShieldCheck className="w-6 h-6 text-sky-400" />
            <span className={`font-sans text-sm font-semibold tracking-wide ${
              isDarkMode ? "text-neutral-300" : "text-neutral-700"
            }`}>
              Zero Aggressive Conduct Policy
            </span>
          </div>

          <div className="h-[20px] w-[1px] bg-white/10 hidden md:block" />

          <div className="flex items-center space-x-3">
            <Star className="w-6 h-6 text-amber-400" />
            <span className={`font-sans text-sm font-semibold tracking-wide ${
              isDarkMode ? "text-neutral-300" : "text-neutral-700"
            }`}>
              Bathinda's Top Redesign Project
            </span>
          </div>
        </div>

      </div>
    </section>
  );
}
