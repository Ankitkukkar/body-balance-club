import React, { useState } from "react";
import { Check, Info, ShieldCheck, Sparkles, HelpCircle } from "lucide-react";
import { PRICING_PLANS, PT_PACKAGES } from "../data";

interface PricingProps {
  accentColor: "lime" | "orange";
  isDarkMode: boolean;
  onOpenInquiryModal: (planName: string) => void;
}

export default function Pricing({ accentColor, isDarkMode, onOpenInquiryModal }: PricingProps) {
  const [activeTab, setActiveTab] = useState<"general" | "pt">("general");
  const accentHex = accentColor === "lime" ? "#C6FF00" : "#FF6B00";

  return (
    <section id="pricing" className={`py-24 transition-colors duration-300 ${
      isDarkMode ? "bg-matte-black text-white" : "bg-white text-matte-black"
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Title */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span 
            className="font-sans font-extrabold text-xs tracking-widest uppercase"
            style={{ color: accentHex }}
          >
            TRANSPARENT PASSES
          </span>
          <h2 className="font-display text-4xl sm:text-5xl uppercase leading-none mt-3">
            MEMBERSHIP INVESTMENTS
          </h2>
          <p className={`font-sans text-sm font-light mt-4 ${
            isDarkMode ? "text-soft-gray" : "text-gray-600"
          }`}>
            Invest in premium health, high-end discipline, and supportive coaches. We do not charge hidden maintenance fees. Everything is clearly mapped.
          </p>
        </div>

        {/* Tab Toggle (General Membership vs PT Package) */}
        <div className="flex justify-center mb-16">
          <div className={`p-1.5 rounded-none border flex space-x-1 ${
            isDarkMode ? "bg-[#111111] border-white/5" : "bg-gray-100 border-black/5"
          }`}>
            <button
              onClick={() => setActiveTab("general")}
              className={`px-6 py-3 rounded-none text-xs font-sans font-bold uppercase tracking-wider transition-all cursor-pointer ${
                activeTab === "general"
                  ? "bg-[#1a1a1a] text-white shadow-sm"
                  : "text-gray-400 hover:text-white"
              }`}
              style={activeTab === "general" ? { borderBottom: `2.5px solid ${accentHex}`, backgroundColor: isDarkMode ? "#1C1C1C" : "#FFFFFF", color: isDarkMode ? "#FFFFFF" : "#000000" } : {}}
            >
              General Club Portals
            </button>
            <button
              onClick={() => setActiveTab("pt")}
              className={`px-6 py-3 rounded-none text-xs font-sans font-bold uppercase tracking-wider transition-all cursor-pointer ${
                activeTab === "pt"
                  ? "bg-[#1a1a1a] text-white shadow-sm"
                  : "text-gray-400 hover:text-white"
              }`}
              style={activeTab === "pt" ? { borderBottom: `2.5px solid ${accentHex}`, backgroundColor: isDarkMode ? "#1C1C1C" : "#FFFFFF", color: isDarkMode ? "#FFFFFF" : "#000000" } : {}}
            >
              Elite Personal Training Packages
            </button>
          </div>
        </div>

        {/* General Club Memberships */}
        {activeTab === "general" && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
            {PRICING_PLANS.map((plan) => {
              const ringColor = plan.popular ? `${accentHex}` : "transparent";
              const isPopular = plan.popular;

              return (
                <div
                  key={plan.id}
                  className={`relative p-8 rounded-none border flex flex-col justify-between transition-all duration-300 hover:scale-[1.02] ${
                    isPopular
                      ? isDarkMode
                        ? "bg-[#161616] border-white/10 shadow-2xl"
                        : "bg-gray-50 border-black/10 shadow-xl"
                      : isDarkMode
                        ? "bg-white/5 border-white/10"
                        : "bg-white border-black/5 shadow-sm"
                  }`}
                  style={{
                    borderColor: isPopular ? accentHex : "",
                  }}
                  onMouseEnter={(e) => {
                    if (!isPopular) {
                      e.currentTarget.style.borderColor = `${accentHex}30`;
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (!isPopular) {
                      e.currentTarget.style.borderColor = isDarkMode ? "rgba(255,255,255,0.1)" : "rgba(0,0,0,0.05)";
                    }
                  }}
                >
                  {/* Popular Tag Overlay */}
                  {isPopular && (
                    <div 
                      className="absolute top-0 right-8 transform -translate-y-1/2 text-[9px] font-sans font-extrabold uppercase tracking-widest px-3 py-1.5 rounded-none z-10"
                      style={{ backgroundColor: accentHex, color: "#111111" }}
                    >
                      ★ MOST POPULAR CHOICE
                    </div>
                  )}

                  <div>
                    <span className="font-sans text-[10px] font-bold uppercase tracking-widest text-[#888]">{plan.subtitle}</span>
                    <h3 className={`font-display text-3xl uppercase leading-none mt-2 ${
                      isDarkMode ? "text-white" : "text-matte-black"
                    }`}>
                      {plan.name}
                    </h3>

                    {/* Price Row */}
                    <div className="my-6 flex items-baseline">
                      <span className="font-display text-4xl font-black italic uppercase tracking-tight" style={{ color: accentHex }}>
                        {plan.price}
                      </span>
                      <span className="font-sans text-xs text-soft-gray ml-2">/ {plan.period}</span>
                    </div>

                    <div className={`h-[1px] my-6 ${isDarkMode ? "bg-white/10" : "bg-black/10"}`} />

                    {/* Features checklist */}
                    <ul className="space-y-3.5">
                      {plan.features.map((feature, idx) => (
                        <li key={idx} className="flex items-start text-xs font-light space-x-3">
                          <Check className="w-4 h-4 mt-0.5 flex-shrink-0" style={{ color: accentHex }} />
                          <span className={isDarkMode ? "text-white/80" : "text-gray-700"}>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-8">
                    <button
                      onClick={() => onOpenInquiryModal(plan.name)}
                      className={`w-full py-4 text-xs font-sans font-extrabold uppercase tracking-widest rounded-none transition-all cursor-pointer text-center ${
                        isPopular
                          ? isDarkMode
                            ? "bg-white text-black hover:bg-neutral-200"
                            : "bg-black text-white hover:bg-neutral-800"
                          : isDarkMode
                            ? "bg-[#111111] text-white hover:bg-white/5 border border-white/10"
                            : "bg-gray-100 text-black hover:bg-neutral-200 border border-black/5"
                      }`}
                      style={isPopular && isDarkMode ? { backgroundColor: accentHex, color: "#111111" } : {}}
                    >
                      Start Your Fitness Journey
                    </button>
                    <span className="font-sans text-[9px] text-[#777] block text-center mt-2.5">
                      Instant profile setup • Free Steam access included
                    </span>
                  </div>

                </div>
              );
            })}
          </div>
        )}

        {/* Elite PT Packages Tab */}
        {activeTab === "pt" && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto items-stretch">
            {PT_PACKAGES.map((pt) => {
              const isEpic = pt.id === "pt-elite";
              return (
                <div
                  key={pt.id}
                  className={`p-8 rounded-none border flex flex-col justify-between transition-all duration-300 hover:scale-[1.02] ${
                    isEpic
                      ? isDarkMode
                        ? "bg-[#161616] border-white/10"
                        : "bg-gray-50 border-black/10 shadow-xl"
                      : isDarkMode
                        ? "bg-white/5 border-white/10"
                        : "bg-white border-black/5 shadow-sm"
                  }`}
                  style={{
                    borderColor: isEpic ? accentHex : "",
                  }}
                  onMouseEnter={(e) => {
                    if (!isEpic) {
                      e.currentTarget.style.borderColor = `${accentHex}30`;
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (!isEpic) {
                      e.currentTarget.style.borderColor = isDarkMode ? "rgba(255,255,255,0.1)" : "rgba(0,0,0,0.05)";
                    }
                  }}
                >
                  <div>
                    {isEpic && (
                      <div className="flex items-center space-x-1 bg-amber-500/10 text-amber-500 border border-amber-500/20 px-2.5 py-1 rounded-none text-[9px] font-sans font-bold uppercase tracking-wider w-max mb-4">
                        <Sparkles className="w-3 h-3" />
                        <span>Maximum Acceleration</span>
                      </div>
                    )}
                    <h3 className={`font-display text-3xl uppercase leading-none ${
                      isDarkMode ? "text-white" : "text-matte-black"
                    }`}>
                      {pt.name}
                    </h3>

                    {/* Price with period */}
                    <div className="my-6 flex items-baseline">
                      <span className="font-display text-4xl font-black italic uppercase tracking-tight" style={{ color: accentHex }}>
                        {pt.price}
                      </span>
                      <span className="font-sans text-xs text-soft-gray ml-2">/ Package ({pt.period})</span>
                    </div>

                    <div className={`h-[1px] my-6 ${isDarkMode ? "bg-white/10" : "bg-black/10"}`} />

                    <ul className="space-y-3.5">
                      {pt.features.map((feat, idx) => (
                        <li key={idx} className="flex items-start text-xs font-light space-x-3">
                          <Check className="w-4 h-4 mt-0.5 flex-shrink-0" style={{ color: accentHex }} />
                          <span className={isDarkMode ? "text-white/80" : "text-gray-700"}>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-8">
                    <button
                      onClick={() => onOpenInquiryModal(pt.name)}
                      className="w-full py-4 text-xs font-sans font-extrabold uppercase tracking-widest rounded-none transition-all cursor-pointer text-center text-black"
                      style={{ backgroundColor: accentHex }}
                    >
                      Secure Coaching Seat
                    </button>
                    <span className="font-sans text-[9px] text-[#777] block text-center mt-2.5">
                      Strict limit of 5 clients per coach at any time
                    </span>
                  </div>

                </div>
              );
            })}
          </div>
        )}

      </div>
    </section>
  );
}
