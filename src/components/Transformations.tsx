import React, { useState } from "react";
import { ArrowLeftRight, Quote, Plus, HelpCircle } from "lucide-react";
import { TRANSFORMATION_STORIES } from "../data";

interface TransformationsProps {
  accentColor: "lime" | "orange";
  isDarkMode: boolean;
}

export default function Transformations({ accentColor, isDarkMode }: TransformationsProps) {
  const [sliderPosition, setSliderPosition] = useState<number>(50);
  const [activeStoryIdx, setActiveStoryIdx] = useState<number>(0);

  const accentHex = accentColor === "lime" ? "#C6FF00" : "#FF6B00";
  const activeStory = TRANSFORMATION_STORIES[activeStoryIdx];

  const handleSliderChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSliderPosition(parseFloat(e.target.value));
  };

  return (
    <section id="transformations" className={`py-24 transition-colors duration-300 ${
      isDarkMode ? "bg-matte-black text-white" : "bg-white text-matte-black"
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Block */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16">
          <div className="max-w-xl">
            <span 
              className="font-sans font-extrabold text-xs tracking-widest uppercase block mb-3"
              style={{ color: accentHex }}
            >
              REAL TRANSFORMATION RESULTS
            </span>
            <h2 className="font-display text-4xl sm:text-5xl uppercase leading-none">
              PROOF IN THE PERFORMANCE
            </h2>
          </div>
          <p className={`mt-4 md:mt-0 font-sans text-sm font-light max-w-sm ${
            isDarkMode ? "text-soft-gray" : "text-gray-600"
          }`}>
            We don't post mock reviews or stock fitness photos. These are real results from residents of Bathinda who trained hard under our local guidance framework on Bhatti Road.
          </p>
        </div>

        {/* Dynamic Interactive Slider Frame + Story selector */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Column 1: Custom Slider (7 Cols) */}
          <div className="lg:col-span-7">
            <div className={`p-4 rounded-none border ${
              isDarkMode ? "bg-[#111111]/40 border-white/5" : "bg-gray-50 border-black/5 shadow-sm"
            }`}>
              
              {/* Double Overlaid Images Frame */}
              <div className="relative w-full h-[350px] sm:h-[480px] rounded-none overflow-hidden select-none">
                
                {/* Background Image (BEFORE - left side mostly) */}
                <img
                  src={activeStory.beforeImg}
                  alt="Before state"
                  className="absolute inset-0 w-full h-full object-cover pointer-events-none filter brightness-50"
                  referrerPolicy="no-referrer"
                />
                
                {/* Overlay text labeling BEFORE */}
                <div className="absolute top-4 left-4 bg-black/85 text-red-500 font-sans text-[10px] uppercase font-extrabold tracking-widest px-3 py-1.5 rounded-none z-20 limit-border">
                  BEFORE CONDITION
                </div>

                {/* Foreground Image (AFTER - right side mostly, clipped) */}
                <div 
                  className="absolute inset-0 h-full overflow-hidden z-10 transition-all"
                  style={{ width: `${sliderPosition}%` }}
                >
                  <img
                    src={activeStory.afterImg}
                    alt="After state"
                    className="absolute inset-0 h-full object-cover pointer-events-none filter brightness-[0.8]"
                    style={{ width: "100%", height: "100%", maxWidth: "none" }}
                    referrerPolicy="no-referrer"
                  />
                  
                  {/* Overlay text labeling AFTER */}
                  <div className="absolute top-4 left-4 bg-black/85 font-sans text-[10px] uppercase font-extrabold tracking-widest px-3 py-1.5 rounded-none z-20 border text-emerald-400" style={{ borderColor: accentHex }}>
                    AFTER (BBC COACHING)
                  </div>
                </div>

                {/* Vertical slider line divider */}
                <div 
                  className="absolute top-0 bottom-0 w-1 bg-white z-30 pointer-events-none shadow-xl flex items-center justify-center"
                  style={{ left: `${sliderPosition}%` }}
                >
                  <div className="absolute w-8 h-8 rounded-none bg-white flex items-center justify-center shadow-2xl border border-neutral-350">
                    <ArrowLeftRight className="w-3.5 h-3.5 text-black" />
                  </div>
                </div>

                {/* Undercover input range overlay matching image structure */}
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={sliderPosition}
                  onChange={handleSliderChange}
                  className="absolute top-0 bottom-0 left-0 w-full h-full opacity-0 z-40 cursor-ew-resize"
                />
              </div>

              {/* Slider Instructions */}
              <div className="text-center mt-4">
                <span className="font-sans text-[10px] text-gray-500 font-medium tracking-wide">
                  ← DRAG SLIDER ACROSS IMAGE TO OBSERVE RE-COMPOSITION DIFFERENCE →
                </span>
              </div>

            </div>
          </div>

          {/* Column 2: Details & Switcher Tabs (5 Cols) */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-10">
            
            {/* Story Switcher Tabs */}
            <div>
              <span className="block font-sans text-xs font-extrabold uppercase tracking-widest text-[#888] mb-4">
                SELECT TRANSFORMED ATHLETE
              </span>
              <div className="grid grid-cols-2 gap-4">
                {TRANSFORMATION_STORIES.map((st, index) => (
                  <button
                    key={st.id}
                    onClick={() => {
                      setActiveStoryIdx(index);
                      setSliderPosition(50); // reset position for satisfaction
                    }}
                    className={`p-4 rounded-none border text-left cursor-pointer transition-all focus:outline-none ${
                      activeStoryIdx === index
                        ? isDarkMode
                          ? "bg-[#111111] border-white/10"
                          : "bg-gray-50 border-black/10 shadow-sm"
                        : isDarkMode
                          ? "bg-transparent border-transparent text-gray-400 hover:text-white"
                          : "bg-transparent border-transparent text-gray-600 hover:text-black"
                    }`}
                    style={activeStoryIdx === index ? { borderLeft: `3px solid ${accentHex}` } : {}}
                  >
                    <span className="font-sans text-[10px] text-gray-500 font-bold block">CASE STUDY {index + 1}</span>
                    <span className={`font-sans font-bold text-sm tracking-wide mt-1 block ${
                      activeStoryIdx === index
                        ? isDarkMode ? "text-white" : "text-black"
                        : isDarkMode ? "text-gray-400" : "text-gray-600"
                    }`}>
                      {st.name}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Selected Athlete Metrics Card */}
            <div className={`p-6 rounded-none border relative ${
              isDarkMode ? "bg-[#111111]/80 border-white/5" : "bg-white border-black/5 shadow-md"
            }`}>
              <Quote className="absolute top-6 right-6 w-10 h-10 text-white/5 pointer-events-none" />

              <h4 className={`font-display text-2xl uppercase ${
                isDarkMode ? "text-white" : "text-matte-black"
              }`}>
                {activeStory.name} Success Study
              </h4>

              <div className="grid grid-cols-3 gap-4 mt-6">
                
                <div className="border-r border-white/5 pr-1">
                  <span className="font-sans text-[9px] text-[#777] uppercase font-bold block">TIMEFRAME</span>
                  <span className="font-display text-xl sm:text-2xl mt-1 block" style={{ color: accentHex }}>
                    {activeStory.duration}
                  </span>
                </div>

                <div className="border-r border-white/5 pr-1">
                  <span className="font-sans text-[9px] text-[#777] uppercase font-bold block">FAT LOST</span>
                  <span className="font-display text-xl sm:text-2xl mt-1 block text-orange-400">
                    {activeStory.lost}
                  </span>
                </div>

                <div>
                  <span className="font-sans text-[9px] text-[#777] uppercase font-bold block">MASS GAINS</span>
                  <span className="font-display text-xl sm:text-2xl mt-1 block text-emerald-400">
                    {activeStory.gained}
                  </span>
                </div>

              </div>

              <div className={`h-[1px] my-5 ${isDarkMode ? "bg-white/5" : "bg-black/10"}`} />

              <p className={`font-sans text-xs leading-relaxed font-light italic ${
                isDarkMode ? "text-soft-gray" : "text-gray-600"
              }`}>
                "{activeStory.testimonial}"
              </p>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
