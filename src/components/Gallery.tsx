import React, { useState } from "react";
import { Maximize2, Crosshair, Sparkles } from "lucide-react";
import { GALLERY_ITEMS } from "../data";
import { GalleryItem } from "../types";

interface GalleryProps {
  accentColor: "lime" | "orange";
  isDarkMode: boolean;
}

export default function Gallery({ accentColor, isDarkMode }: GalleryProps) {
  const [filter, setFilter] = useState<"all" | "workout" | "cardio" | "functional" | "spa">("all");
  const [activePhoto, setActivePhoto] = useState<GalleryItem | null>(null);

  const accentHex = accentColor === "lime" ? "#C6FF00" : "#FF6B00";

  const categories = [
    { key: "all", label: "Show All Zones" },
    { key: "workout", label: "Strength Arena" },
    { key: "cardio", label: "Cardio Loft" },
    { key: "functional", label: "Crossfit Turf" },
    { key: "spa", label: "Steam & Spa" }
  ];

  const filteredItems = filter === "all" 
    ? GALLERY_ITEMS 
    : GALLERY_ITEMS.filter(it => it.category === filter);

  return (
    <section id="gallery" className={`py-24 transition-colors duration-300 ${
      isDarkMode ? "bg-matte-black text-white" : "bg-white text-matte-black"
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Title */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span 
            className="font-sans font-extrabold text-xs tracking-widest uppercase"
            style={{ color: accentHex }}
          >
            HIGH-END INFRASTRUCTURE
          </span>
          <h2 className="font-display text-4xl sm:text-5xl uppercase leading-none mt-3">
            THE 12,000 SQ. FT. ARENA
          </h2>
          <p className={`font-sans text-sm font-light mt-4 ${
            isDarkMode ? "text-soft-gray" : "text-gray-600"
          }`}>
            Take a visual tour through our meticulously balanced training grids on Bhatti Road. Every Zone is designed to stimulate focus, performance, and complete muscle synchronization.
          </p>
        </div>

        {/* Filter List */}
        <div className="flex flex-wrap justify-center items-center gap-1.5 mb-12">
          {categories.map((cat) => (
            <button
              key={cat.key}
              onClick={() => setFilter(cat.key as any)}
              className={`px-4 py-2 text-xs font-sans font-bold uppercase tracking-widest rounded-none transition-all cursor-pointer ${
                filter === cat.key
                  ? "bg-white text-black border border-transparent"
                  : isDarkMode
                    ? "text-white/60 hover:text-white bg-[#111111]/80 hover:bg-[#161616] border border-white/5"
                    : "text-gray-600 hover:text-black bg-gray-100 hover:bg-gray-200 border border-black/5"
              }`}
              style={filter === cat.key ? { backgroundColor: accentHex, color: "#111111" } : {}}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Interactive Image Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              onClick={() => setActivePhoto(item)}
              className="relative rounded-none overflow-hidden h-[300px] cursor-pointer group shadow-lg border border-transparent"
              style={{ contentVisibility: "auto" } as any}
            >
              <img
                src={item.imageUrl}
                alt={item.title}
                className="w-full h-full object-cover transition-transform duration-700 ease-out scale-100 group-hover:scale-105 filter brightness-[0.75] group-hover:brightness-[0.9]"
                referrerPolicy="no-referrer"
              />

              {/* Hover Dark/Gradient Cover */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/40 to-black/20 opacity-60 group-hover:opacity-80 transition-opacity duration-300" />

              {/* Framing Border lines */}
              <div 
                className="absolute inset-4 border border-white/0 group-hover:border-white/10 rounded-none transition-all duration-300 z-10 pointer-events-none"
              />

              {/* Floating Expand button */}
              <div className="absolute top-4 right-4 p-2 bg-black/70 hover:bg-black text-white rounded-none transition-transform scale-0 group-hover:scale-100 z-20">
                <Maximize2 className="w-3.5 h-3.5" />
              </div>

              {/* Title & Category Badge */}
              <div className="absolute bottom-5 left-5 right-5 z-20 flex flex-col items-start">
                <span 
                  className="font-sans text-[8px] font-bold tracking-widest uppercase mb-1.5 px-2.5 py-1 rounded-none"
                  style={{ backgroundColor: `${accentHex}20`, color: accentHex, border: `1px solid ${accentHex}30` }}
                >
                  {categories.find(c => c.key === item.category)?.label || "ZONE"}
                </span>
                
                <h3 className="font-display text-lg text-white uppercase tracking-wide leading-tight mt-1">
                  {item.title}
                </h3>
              </div>
            </div>
          ))}
        </div>

        {/* Lightbox / Zoom Modal overlay */}
        {activePhoto && (
          <div 
            className="fixed inset-0 bg-black/95 z-50 flex items-center justify-center p-4 backdrop-blur-md"
            onClick={() => setActivePhoto(null)}
          >
            <div 
              className="relative max-w-4xl w-full max-h-[85vh] overflow-hidden rounded-none flex flex-col border border-white/10"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setActivePhoto(null)}
                className="absolute top-4 right-4 bg-black/80 hover:bg-black p-2.5 rounded-none text-white z-50 border border-white/10"
              >
                ✕
              </button>
              
              <img
                src={activePhoto.imageUrl}
                alt={activePhoto.title}
                className="w-full h-auto object-contain max-h-[70vh] bg-[#111111]"
                referrerPolicy="no-referrer"
              />

              <div className="bg-[#111111] p-6 flex flex-col md:flex-row md:items-center justify-between border-t border-white/5 z-40 text-white">
                <div>
                  <span className="font-sans text-xs uppercase font-extrabold tracking-widest text-[#999]" style={{ color: accentHex }}>
                    {activePhoto.category.toUpperCase()} ZONE • BODY BALANCE CLUB
                  </span>
                  <h4 className="font-display text-2xl uppercase mt-1 text-white">
                    {activePhoto.title}
                  </h4>
                </div>
                <div className="mt-4 md:mt-0">
                  <span className="font-sans text-xs italic text-soft-gray font-light">
                    *Actual photos from Bhatti Road facility
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}

      </div>
    </section>
  );
}
