import React, { useState } from "react";
import { 
  Dumbbell, 
  Flame, 
  Zap, 
  Crown, 
  Music, 
  Compass, 
  Swords, 
  Bike, 
  Apple, 
  ShowerHead, 
  Sparkles,
  ArrowUpRight 
} from "lucide-react";
import { SERVICES } from "../data";
import { Service } from "../types";

interface ServicesProps {
  accentColor: "lime" | "orange";
  isDarkMode: boolean;
  onOpenTrialModal: () => void;
}

// Icon mapper for dynamic component rendering
const ICON_MAP: Record<string, React.ComponentType<any>> = {
  Dumbbell,
  Flame,
  Zap,
  Crown,
  Music,
  Compass,
  Swords,
  Bike,
  Apple,
  ShowerHead: ShowerHead || Sparkles, // Fallback check
};

export default function Services({ accentColor, isDarkMode, onOpenTrialModal }: ServicesProps) {
  const [selectedTab, setSelectedTab] = useState<"all" | "strength" | "group" | "wellness">("all");
  const accentHex = accentColor === "lime" ? "#C6FF00" : "#FF6B00";

  // Filter logic based on tab mappings
  const filteredServices = SERVICES.filter((s) => {
    if (selectedTab === "all") return true;
    if (selectedTab === "strength") {
      return ["weight-training", "crossfit", "personal-training"].includes(s.id);
    }
    if (selectedTab === "group") {
      return ["hiit", "zumba-aerobics", "kickboxing", "cycling"].includes(s.id);
    }
    if (selectedTab === "wellness") {
      return ["yoga-pilates", "nutrition-consulting", "spa-sauna"].includes(s.id);
    }
    return true;
  });

  const categories = [
    { key: "all", label: "All Disciplines" },
    { key: "strength", label: "Strength & Power" },
    { key: "group", label: "HIIT & Cardio" },
    { key: "wellness", label: "Holistic Wellness" },
  ];

  return (
    <section id="services" className={`py-24 transition-colors duration-300 ${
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
              WORLD-CLASS UTILITIES
            </span>
            <h2 className="font-display text-4xl sm:text-5xl uppercase leading-none">
              CHOOSE YOUR LIFELINE.<br />
              DOMINATE EVERY STANDARD.
            </h2>
          </div>
          <p className={`mt-4 md:mt-0 font-sans text-sm font-light max-w-sm ${
            isDarkMode ? "text-soft-gray" : "text-gray-600"
          }`}>
            We offer specialized, premium zones engineered for precise biomechanics, metabolic rate boosts, and luxury muscular restoration under Bhatti Road guidelines.
          </p>
        </div>

        {/* Categories Tab Bar */}
        <div className="flex flex-wrap items-center gap-2 mb-12 pb-4 border-b border-white/5">
          {categories.map((cat) => (
            <button
              key={cat.key}
              onClick={() => setSelectedTab(cat.key as any)}
              className={`px-5 py-2.5 sm:px-6 sm:py-3.5 rounded-none font-sans font-bold text-xs uppercase tracking-widest transition-all cursor-pointer ${
                selectedTab === cat.key
                  ? `text-[#111111] bg-white border border-transparent`
                  : isDarkMode
                    ? "text-white/60 bg-[#111111]/80 hover:bg-[#161616] border border-white/5 hover:text-white"
                    : "text-gray-700 bg-gray-100 hover:bg-gray-200 border border-black/5"
              }`}
              style={selectedTab === cat.key ? { backgroundColor: accentHex } : {}}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Services Showcase Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredServices.map((service) => {
            const IconComponent = ICON_MAP[service.iconName] || Dumbbell;
            return (
              <div
                key={service.id}
                onClick={onOpenTrialModal}
                className={`p-8 rounded-none border transition-all duration-300 cursor-pointer flex flex-col justify-between h-[310px] group ${
                  isDarkMode
                    ? "bg-white/5 border-white/10 hover:bg-[#111111]"
                    : "bg-gray-50 border-black/5 hover:border-black/10 hover:bg-gray-100/80 shadow-sm"
                }`}
                style={{ "--accent-hover": accentHex } as any}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = accentHex;
                  if (isDarkMode) e.currentTarget.style.boxShadow = `0 10px 30px ${accentHex}05`;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = isDarkMode ? "rgba(255,255,255,0.1)" : "rgba(0,0,0,0.05)";
                  e.currentTarget.style.boxShadow = "none";
                }}
              >
                <div>
                  {/* Icon & Category Tag Header row */}
                  <div className="flex items-center justify-between mb-6">
                    <div 
                      className="p-3 rounded-none transition-transform duration-300 group-hover:scale-110"
                      style={{ 
                        backgroundColor: isDarkMode ? "#111111" : "#E5E7EB",
                        color: accentHex 
                      }}
                    >
                      <IconComponent className="w-5 h-5" />
                    </div>
                    
                    <span className={`font-sans font-bold text-[9px] tracking-[0.15em] px-3 py-1 rounded-none border uppercase ${
                      isDarkMode ? "border-white/5 bg-white/5 text-white/50" : "border-black/5 bg-black/5 text-gray-700"
                    }`}>
                      {service.tag}
                    </span>
                  </div>

                  {/* Service Title */}
                  <h3 className={`font-display text-xl font-bold uppercase transition-colors ${
                    isDarkMode ? "text-white group-hover:text-white" : "text-matte-black"
                  }`}>
                    {service.title}
                  </h3>

                  {/* Brief description */}
                  <p className={`font-sans text-xs font-light mt-3 leading-relaxed ${
                    isDarkMode ? "text-white/60" : "text-gray-600"
                  }`}>
                    {service.description}
                  </p>
                </div>

                {/* Card CTA pointer */}
                <div className="flex items-center space-x-1 mt-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <span 
                    className="font-sans font-bold text-xs uppercase tracking-wider"
                    style={{ color: accentHex }}
                  >
                    Register Interest
                  </span>
                  <ArrowUpRight className="w-3.5 h-3.5" style={{ color: accentHex }} />
                </div>
              </div>
            );
          })}
        </div>
        
      </div>
    </section>
  );
}
