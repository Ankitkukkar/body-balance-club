import React, { useState } from "react";
import { ChevronLeft, ChevronRight, Instagram, GraduationCap, Award, Calendar } from "lucide-react";
import { TRAINERS } from "../data";
import { Trainer } from "../types";

interface TrainersProps {
  accentColor: "lime" | "orange";
  isDarkMode: boolean;
}

export default function Trainers({ accentColor, isDarkMode }: TrainersProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const accentHex = accentColor === "lime" ? "#C6FF00" : "#FF6B00";

  const nextTrainer = () => {
    setActiveIndex((prev) => (prev + 1) % TRAINERS.length);
  };

  const prevTrainer = () => {
    setActiveIndex((prev) => (prev - 1 + TRAINERS.length) % TRAINERS.length);
  };

  const activeTrainer = TRAINERS[activeIndex];

  return (
    <section id="trainers" className={`py-24 transition-colors duration-300 ${
      isDarkMode ? "bg-matte-black text-white" : "bg-gray-50 text-matte-black"
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Block */}
        <div className="text-center max-w-2xl mx-auto mb-20">
          <span 
            className="font-sans font-extrabold text-xs tracking-widest uppercase"
            style={{ color: accentHex }}
          >
            CHAMPIONSHIP MENTORSHIP
          </span>
          <h2 className="font-display text-4xl sm:text-5xl uppercase leading-none mt-3">
            MEET THE ELITE DIRECTORS
          </h2>
          <p className={`font-sans text-sm font-light mt-4 ${
            isDarkMode ? "text-soft-gray" : "text-gray-600"
          }`}>
            We don't employ standard gym floor supervisors. Our trainers hold elite, internationally recognized certifications and represent top-tier strength mechanics.
          </p>
        </div>

        {/* Master Showcase Grid (Left: Multi-Trainer List / Right: Deep-Dive Profile with large photo) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Direct selection card picker (5 Cols) */}
          <div className="lg:col-span-5 space-y-4 order-2 lg:order-1">
            <h3 className={`font-display text-xl uppercase tracking-wider mb-6 ${
              isDarkMode ? "text-neutral-400" : "text-neutral-800"
            }`}>
              Select Expert Coach
            </h3>
            
            <div className="space-y-4">
              {TRAINERS.map((trainer, index) => {
                const isSelected = activeIndex === index;
                return (
                  <button
                    key={trainer.id}
                    onClick={() => setActiveIndex(index)}
                    className={`w-full text-left p-6 rounded-none transition-all duration-300 flex items-center space-x-5 border focus:outline-none cursor-pointer ${
                      isSelected
                        ? isDarkMode
                          ? "bg-[#111111] border-white/10"
                          : "bg-white border-black/10 shadow-md"
                        : isDarkMode
                          ? "bg-[#111111]/40 border-transparent hover:bg-[#111111]/80 hover:border-white/5"
                          : "bg-transparent border-transparent hover:bg-gray-100 hover:border-black/5"
                    }`}
                  >
                    {/* Square Image instead of circle to match modern brutalist theme */}
                    <div className="relative w-14 h-14 rounded-none overflow-hidden flex-shrink-0">
                      <img
                        src={trainer.imageUrl}
                        alt={trainer.name}
                        className="w-full h-full object-cover"
                        referrerPolicy="no-referrer"
                      />
                      {isSelected && (
                        <div 
                          className="absolute inset-0 border-2 rounded-none pointer-events-none"
                          style={{ borderColor: accentHex }}
                        />
                      )}
                    </div>

                    {/* Meta */}
                    <div className="flex-1 min-w-0">
                      <h4 className={`font-sans font-bold text-sm tracking-wide truncate ${
                        isSelected 
                          ? isDarkMode ? "text-white" : "text-black"
                          : isDarkMode ? "text-gray-300" : "text-gray-700"
                      }`}>
                        {trainer.name}
                      </h4>
                      <p className={`font-sans text-xs font-light mt-0.5 truncate ${
                        isSelected ? "text-soft-gray" : "text-gray-500"
                      }`}>
                        {trainer.role}
                      </p>
                    </div>

                    {/* Selection Dot */}
                    {isSelected && (
                      <div 
                        className="w-2.5 h-2.5 rounded-none"
                        style={{ backgroundColor: accentHex }}
                      />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Slider navigative indicators */}
            <div className="flex items-center space-x-3 pt-6">
              <button
                onClick={prevTrainer}
                className={`p-3 rounded-none border transition-colors ${
                  isDarkMode 
                    ? "bg-[#111111] border-white/5 text-white hover:bg-white/5" 
                    : "bg-white border-black/10 text-black hover:bg-gray-50"
                }`}
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              
              <span className="font-sans text-xs font-bold uppercase tracking-widest text-[#888888]">
                Coach {activeIndex + 1} of {TRAINERS.length}
              </span>

              <button
                onClick={nextTrainer}
                className={`p-3 rounded-none border transition-colors ${
                  isDarkMode 
                    ? "bg-[#111111] border-white/5 text-white hover:bg-white/5" 
                    : "bg-white border-black/10 text-black hover:bg-gray-50"
                }`}
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Right Column: Complete Display card of Selected coach (7 Cols) */}
          <div className="lg:col-span-7 order-1 lg:order-2">
            <div className={`p-8 rounded-none border flex flex-col md:flex-row gap-8 ${
              isDarkMode ? "bg-[#111111]/80 border-white/5" : "bg-white border-black/5 shadow-md"
            }`}>
              
              {/* Photo Frame */}
              <div className="md:w-1/2 flex-shrink-0">
                <div className="relative overflow-hidden rounded-none h-[340px] sm:h-[400px]">
                  <img
                    src={activeTrainer.imageUrl}
                    alt={activeTrainer.name}
                    className="w-full h-full object-cover filter brightness-[0.8] tracking-widest"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-matte-black/70 to-transparent pointer-events-none" />
                  
                  {/* Floating Insta Button */}
                  <a
                    href={activeTrainer.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="absolute bottom-4 right-4 p-3 bg-black/80 hover:bg-black/100 text-white rounded-none transition-transform hover:scale-110 border border-white/10"
                    title="Follow on Instagram"
                  >
                    <Instagram className="w-4 h-4 text-[#E1306C]" />
                  </a>
                </div>
              </div>

              {/* Bio Details */}
              <div className="flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center space-x-2">
                    <Calendar className="w-4 h-4 text-[#888]" />
                    <span className="font-sans text-xs font-semibold tracking-wider text-soft-gray uppercase text-amber-500">
                      {activeTrainer.experience}
                    </span>
                  </div>

                  <h3 className={`font-display text-3xl uppercase leading-none mt-2 ${
                    isDarkMode ? "text-white" : "text-matte-black"
                  }`}>
                    {activeTrainer.name}
                  </h3>
                  
                  <p className="font-sans text-sm font-semibold mt-1" style={{ color: accentHex }}>
                    {activeTrainer.role}
                  </p>

                  {/* Certifications Block */}
                  <div className="mt-6">
                    <h5 className={`font-sans font-bold text-xs uppercase tracking-wider mb-2.5 flex items-center gap-1.5 ${
                      isDarkMode ? "text-gray-300" : "text-gray-800"
                    }`}>
                      <GraduationCap className="w-4 h-4" />
                      <span>Credentials & Degrees</span>
                    </h5>
                    <ul className="space-y-1.5">
                      {activeTrainer.certifications.map((cert, i) => (
                        <li key={i} className="flex items-start text-xs font-light space-x-2">
                          <span 
                            className="w-1.5 h-1.5 mt-1 rounded-none flex-shrink-0"
                            style={{ backgroundColor: accentHex }}
                          />
                          <span className={isDarkMode ? "text-soft-gray" : "text-gray-600"}>{cert}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Specialization list */}
                  <div className="mt-6">
                    <h5 className={`font-sans font-bold text-xs uppercase tracking-wider mb-2.5 flex items-center gap-1.5 ${
                      isDarkMode ? "text-gray-300" : "text-gray-800"
                    }`}>
                      <Award className="w-4 h-4" />
                      <span>Specialist Programming</span>
                    </h5>
                    <div className="flex flex-wrap gap-1.5">
                      {activeTrainer.specialization.map((spec, i) => (
                        <span
                          key={i}
                          className={`text-[10px] font-sans font-bold uppercase tracking-wider px-2.5 py-1 rounded-none border ${
                            isDarkMode
                              ? "bg-white/5 border-white/10 text-gray-300"
                              : "bg-gray-100 border-black/10 text-gray-700"
                          }`}
                        >
                          {spec}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

              </div>
              
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
