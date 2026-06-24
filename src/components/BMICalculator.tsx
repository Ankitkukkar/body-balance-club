import React, { useState, useEffect } from "react";
import { Calculator, Info, ShieldAlert, Sparkles, Scale } from "lucide-react";

interface BMICalculatorProps {
  accentColor: "lime" | "orange";
  isDarkMode: boolean;
}

export default function BMICalculator({ accentColor, isDarkMode }: BMICalculatorProps) {
  const [unit, setUnit] = useState<"metric" | "imperial">("metric");
  
  // States in Metric
  const [weightKg, setWeightKg] = useState<number>(72);
  const [heightCm, setHeightCm] = useState<number>(175);

  // States in Imperial (will map back/forth)
  const [weightLbs, setWeightLbs] = useState<number>(160);
  const [heightFt, setHeightFt] = useState<number>(5);
  const [heightIn, setHeightIn] = useState<number>(9);

  const [bmi, setBmi] = useState<number>(23.5);
  const [category, setCategory] = useState<string>("Normal");
  const [categoryColor, setCategoryColor] = useState<string>("text-emerald-400");
  const [categoryProgress, setCategoryProgress] = useState<number>(50); // percentage representation on gauge

  const accentHex = accentColor === "lime" ? "#C6FF00" : "#FF6B00";

  // Recalculate BMI whenever inputs change
  useEffect(() => {
    let calculatedBmi = 23.5;
    if (unit === "metric") {
      calculatedBmi = weightKg / ((heightCm / 100) * (heightCm / 100));
    } else {
      const totalInches = heightFt * 12 + heightIn;
      calculatedBmi = (weightLbs / (totalInches * totalInches)) * 703;
    }

    if (isNaN(calculatedBmi) || !isFinite(calculatedBmi) || calculatedBmi <= 0) {
      calculatedBmi = 0;
    }

    const roundedBmi = parseFloat(calculatedBmi.toFixed(1));
    setBmi(roundedBmi);

    // Determine category
    if (roundedBmi < 18.5) {
      setCategory("Underweight");
      setCategoryColor("text-sky-400");
      setCategoryProgress(Math.min(100, Math.max(0, (roundedBmi / 18.5) * 25)));
    } else if (roundedBmi >= 18.5 && roundedBmi < 25) {
      setCategory("Normal Weight");
      setCategoryColor("text-emerald-400");
      setCategoryProgress(25 + ((roundedBmi - 18.5) / 6.5) * 25);
    } else if (roundedBmi >= 25 && roundedBmi < 30) {
      setCategory("Overweight");
      setCategoryColor("text-amber-500");
      setCategoryProgress(50 + ((roundedBmi - 25) / 5) * 25);
    } else {
      setCategory("Obese Standard");
      setCategoryColor("text-rose-500");
      setCategoryProgress(75 + Math.min(25, ((roundedBmi - 30) / 10) * 25));
    }
  }, [unit, weightKg, heightCm, weightLbs, heightFt, heightIn]);

  // Sync utilities when switching units
  const handleUnitChange = (newUnit: "metric" | "imperial") => {
    if (newUnit === "imperial" && unit === "metric") {
      const lbs = Math.round(weightKg * 2.20462);
      const totalInches = Math.round(heightCm * 0.393701);
      const ft = Math.floor(totalInches / 12);
      const inches = totalInches % 12;

      setWeightLbs(lbs);
      setHeightFt(ft);
      setHeightIn(inches);
    } else if (newUnit === "metric" && unit === "imperial") {
      const kg = Math.round(weightLbs / 2.20462);
      const cms = Math.round((heightFt * 12 + heightIn) * 2.54);

      setWeightKg(kg);
      setHeightCm(cms);
    }
    setUnit(newUnit);
  };

  // Lifestyle recommendations based on category
  const getRecommendation = () => {
    switch (category) {
      case "Underweight":
        return "Focus on progressive strength training paired with a healthy caloric surplus. Prioritize protein and complex carbs to foster safe lean muscular weight gain.";
      case "Normal Weight":
        return "Excellent dynamic alignment! Focus on body re-composition, metabolic endurance conditioning, and active mobility routines to maintain optimal biomechanics.";
      case "Overweight":
        return "Consider adding HIIT conditioning 3 times a week, combined with systematic progressive resistance training and a light, steady caloric deficit.";
      default:
        return "Prioritize structured resistance training to preserve lean mass while focusing on customized nutritional coaching and consistent low-impact state cardiovascular cardio.";
    }
  };

  return (
    <section id="bmi" className={`py-24 transition-colors duration-300 ${
      isDarkMode ? "bg-[#0b0b0b] text-white" : "bg-gray-50 text-matte-black"
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Core Layout Structure */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Left Column (Details and instructions) - 5 Cols */}
          <div className="lg:col-span-5 flex flex-col space-y-6">
            <span 
              className="font-sans font-extrabold text-xs tracking-widest uppercase"
              style={{ color: accentHex }}
            >
              METRIC DIAGNOSTICS
            </span>
            <h2 className="font-display text-4xl sm:text-5xl uppercase leading-none">
              BODY MAS COMPOSITION INDEX
            </h2>
            <p className={`font-sans text-sm font-light leading-relaxed ${
              isDarkMode ? "text-soft-gray" : "text-gray-600"
            }`}>
              Your Body Mass Index (BMI) provides a scientifically validated starting baseline for weight categories. Drag the metrics sliders below to immediately identify your current diagnostic region and lock down premium fitness goal parameters.
            </p>

            <div className={`p-6 rounded-none border flex items-start space-x-3.5 ${
              isDarkMode ? "bg-[#111111]/40 border-white/5" : "bg-white border-black/5 shadow-sm"
            }`}>
              <Scale className="w-5 h-5 flex-shrink-0 text-amber-400 mt-1" />
              <div>
                <h4 className={`font-sans font-bold text-sm ${
                  isDarkMode ? "text-white" : "text-black"
                }`}>
                  Punjab Performance Targets
                </h4>
                <p className={`font-sans text-xs font-light mt-1 ${
                  isDarkMode ? "text-soft-gray" : "text-gray-600"
                }`}>
                  For specialized bodybuilding or high muscular density, BMI may not trace body fat perfectly. Consult Guru Coach Gurpreet at Bhatti Road for a complete multi-sensor bio-impedance check!
                </p>
              </div>
            </div>
          </div>

          {/* Right Column (Interactive Interactive Calculator Block) - 7 Cols */}
          <div className="lg:col-span-7">
            <div className={`p-8 rounded-none border relative overflow-hidden ${
              isDarkMode ? "bg-[#111111] border-white/10" : "bg-white border-black/5 shadow-lg"
            }`}>
              
              {/* Unit Toggler Row */}
              <div className="flex items-center justify-between border-b border-white/5 pb-6 mb-8">
                <span className="font-sans text-xs font-extrabold uppercase tracking-widest text-[#888]">
                  UNIT SELECTION TOOL
                </span>

                <div className={`flex p-0.5 rounded-none border ${
                  isDarkMode ? "bg-black/40 border-white/5" : "bg-gray-100 border-black/5"
                }`}>
                  <button
                    onClick={() => handleUnitChange("metric")}
                    className={`px-4 py-2 text-[10px] font-sans font-bold uppercase tracking-wider rounded-none cursor-pointer transition-all ${
                      unit === "metric"
                        ? "bg-[#1a1a1a] text-white"
                        : "text-gray-500 hover:text-white"
                    }`}
                    style={unit === "metric" ? { backgroundColor: isDarkMode ? "#1C1C1C" : "#FFFFFF", color: isDarkMode ? "#FFFFFF" : "#000000" } : {}}
                  >
                    METRIC (KG / CM)
                  </button>
                  <button
                    onClick={() => handleUnitChange("imperial")}
                    className={`px-4 py-2 text-[10px] font-sans font-bold uppercase tracking-wider rounded-none cursor-pointer transition-all ${
                      unit === "imperial"
                        ? "bg-[#1a1a1a] text-white"
                        : "text-gray-500 hover:text-white"
                    }`}
                    style={unit === "imperial" ? { backgroundColor: isDarkMode ? "#1C1C1C" : "#FFFFFF", color: isDarkMode ? "#FFFFFF" : "#000000" } : {}}
                  >
                    IMPERIAL (LBS / FT-IN)
                  </button>
                </div>
              </div>

              {/* Sliders Area */}
              <div className="space-y-8">
                {unit === "metric" ? (
                  <>
                    {/* Weight Metric Slider */}
                    <div>
                      <div className="flex justify-between items-baseline mb-2">
                        <label className={`font-sans font-bold text-xs uppercase tracking-wide ${
                          isDarkMode ? "text-gray-300" : "text-gray-700"
                        }`}>
                          CURRENT BODY WEIGHT
                        </label>
                        <span className="font-display text-2xl font-bold" style={{ color: accentHex }}>
                          {weightKg} <span className="text-xs font-sans text-soft-gray font-light">KG</span>
                        </span>
                      </div>
                      <input
                        type="range"
                        min="35"
                        max="160"
                        value={weightKg}
                        onChange={(e) => setWeightKg(parseInt(e.target.value))}
                        className="w-full h-1 bg-neutral-800 rounded-none appearance-none cursor-pointer accent-electric-lime"
                        style={{ accentColor: accentHex }}
                      />
                      <div className="flex justify-between font-sans text-[10px] text-gray-500 mt-1">
                        <span>35 KG</span>
                        <span>160 KG</span>
                      </div>
                    </div>

                    {/* Height Metric Slider */}
                    <div>
                      <div className="flex justify-between items-baseline mb-2">
                        <label className={`font-sans font-bold text-xs uppercase tracking-wide ${
                          isDarkMode ? "text-gray-300" : "text-gray-700"
                        }`}>
                          Current Standing Height
                        </label>
                        <span className="font-display text-2xl font-bold" style={{ color: accentHex }}>
                          {heightCm} <span className="text-xs font-sans text-soft-gray font-light">CM</span>
                        </span>
                      </div>
                      <input
                        type="range"
                        min="110"
                        max="225"
                        value={heightCm}
                        onChange={(e) => setHeightCm(parseInt(e.target.value))}
                        className="w-full h-1 bg-neutral-800 rounded-none appearance-none cursor-pointer"
                        style={{ accentColor: accentHex }}
                      />
                      <div className="flex justify-between font-sans text-[10px] text-gray-500 mt-1">
                        <span>110 CM</span>
                        <span>225 CM</span>
                      </div>
                    </div>
                  </>
                ) : (
                  <>
                    {/* Weight Imperial Slider */}
                    <div>
                      <div className="flex justify-between items-baseline mb-2">
                        <label className={`font-sans font-bold text-xs uppercase tracking-wide ${
                          isDarkMode ? "text-gray-300" : "text-gray-700"
                        }`}>
                          CURRENT BODY WEIGHT
                        </label>
                        <span className="font-display text-2xl font-bold" style={{ color: accentHex }}>
                          {weightLbs} <span className="text-xs font-sans text-soft-gray font-light">LBS</span>
                        </span>
                      </div>
                      <input
                        type="range"
                        min="80"
                        max="350"
                        value={weightLbs}
                        onChange={(e) => setWeightLbs(parseInt(e.target.value))}
                        className="w-full h-1 bg-neutral-800 rounded-none appearance-none cursor-pointer"
                        style={{ accentColor: accentHex }}
                      />
                      <div className="flex justify-between font-sans text-[10px] text-gray-500 mt-1">
                        <span>80 LBS</span>
                        <span>350 LBS</span>
                      </div>
                    </div>

                    {/* Height Imperial Selectors */}
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <span className={`block font-sans font-bold text-xs uppercase tracking-wide mb-2 ${
                          isDarkMode ? "text-gray-300" : "text-gray-700"
                        }`}>
                          Height Feet (FT)
                        </span>
                        <select
                          value={heightFt}
                          onChange={(e) => setHeightFt(parseInt(e.target.value))}
                          className={`w-full p-3.5 rounded-none border focus:outline-none ${
                            isDarkMode 
                              ? "bg-black/60 border-white/5 text-white" 
                              : "bg-gray-100 border-black/5 text-black"
                          }`}
                        >
                          {[4, 5, 6, 7].map((f) => (
                            <option key={f} value={f} className="bg-matte-black text-white">{f} Feet</option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <span className={`block font-sans font-bold text-xs uppercase tracking-wide mb-2 ${
                          isDarkMode ? "text-gray-300" : "text-gray-700"
                        }`}>
                          Height Inches (IN)
                        </span>
                        <select
                          value={heightIn}
                          onChange={(e) => setHeightIn(parseInt(e.target.value))}
                          className={`w-full p-3.5 rounded-none border focus:outline-none ${
                            isDarkMode 
                              ? "bg-black/60 border-white/5 text-white" 
                              : "bg-gray-100 border-black/5 text-black"
                          }`}
                        >
                          {[...Array(12)].map((_, i) => (
                            <option key={i} value={i} className="bg-matte-black text-white">{i} Inches</option>
                          ))}
                        </select>
                      </div>
                    </div>
                  </>
                )}
              </div>

              {/* BMI Output Billboard */}
              <div className={`mt-10 p-6 rounded-none ${
                isDarkMode ? "bg-black/40 border border-white/10" : "bg-gray-50 border border-black/5"
              }`}>
                <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                  
                  {/* Gauge indicator and score (5 cols) */}
                  <div className="md:col-span-5 text-center md:text-left border-b md:border-b-0 md:border-r border-white/5 pb-6 md:pb-0">
                    <span className="font-sans text-[10px] text-[#888] tracking-wider uppercase font-bold">Calculated BMI</span>
                    <div className="font-display text-5xl font-extrabold text-white mt-1 leading-none flex items-baseline justify-center md:justify-start">
                      {bmi}
                    </div>

                    <span className={`block font-sans text-xs font-bold uppercase tracking-wider mt-2.5 ${categoryColor}`}>
                      • {category}
                    </span>
                  </div>

                  {/* Recommendation Text (7 cols) */}
                  <div className="md:col-span-7 pl-0 md:pl-4">
                    <span className="font-sans text-[10px] text-[#666] font-bold uppercase tracking-wider block mb-1">
                      Professional Advice
                    </span>
                    <p className={`font-sans text-xs leading-relaxed font-light ${
                      isDarkMode ? "text-white/80" : "text-gray-750"
                    }`}>
                      {getRecommendation()}
                    </p>
                  </div>
                </div>

                {/* Progress bar scale */}
                <div className="mt-6 pt-4 border-t border-white/5">
                  <div className="w-full h-1.5 bg-neutral-800 rounded-none overflow-hidden relative">
                    <div 
                      className="h-full rounded-none transition-all duration-350 animate-none"
                      style={{ 
                        width: `${categoryProgress}%`, 
                        backgroundColor: categoryColor.includes("sky") ? "#38bdf8" : categoryColor.includes("emerald") ? "#34d399" : categoryColor.includes("amber") ? "#f59e0b" : "#f43f5e"
                      }}
                    />
                  </div>
                  <div className="flex justify-between text-[8px] font-sans text-gray-500 mt-1.5 uppercase tracking-wide">
                    <span>18.5 (Lean)</span>
                    <span>25.0 (Optimal)</span>
                    <span>30.0 (High)</span>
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
