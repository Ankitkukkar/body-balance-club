import React, { useState } from "react";
import { Menu, X, Flame, Zap, Sun, Moon } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface NavbarProps {
  accentColor: "lime" | "orange";
  setAccentColor: (color: "lime" | "orange") => void;
  isDarkMode: boolean;
  setIsDarkMode: (dark: boolean) => void;
  onOpenTrialModal: () => void;
}

export default function Navbar({
  accentColor,
  setAccentColor,
  isDarkMode,
  setIsDarkMode,
  onOpenTrialModal,
}: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: "About", href: "#about" },
    { name: "Services", href: "#services" },
    { name: "Trainers", href: "#trainers" },
    { name: "Amenities", href: "#gallery" },
    { name: "Pricing", href: "#pricing" },
    { name: "BMI Calculator", href: "#bmi" },
    { name: "Transformations", href: "#transformations" },
    { name: "Contact", href: "#contact" },
  ];

  const accentHex = accentColor === "lime" ? "#C6FF00" : "#FF6B00";

  return (
    <header className={`fixed top-0 left-0 w-full z-50 transition-colors duration-300 backdrop-blur-md border-b ${
      isDarkMode 
        ? "bg-matte-black/80 border-white/5 text-white" 
        : "bg-white/80 border-black/5 text-matte-black"
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Brand Logo */}
          <a href="#" className="flex items-center gap-2 group focus:outline-none">
            <div 
              className="w-8 h-8 rounded-sm rotate-45 flex items-center justify-center transition-transform duration-300 group-hover:scale-110"
              style={{ backgroundColor: accentHex }}
            >
              <div className="w-4 h-4 bg-black -rotate-45 flex items-center justify-center">
                <Flame className="w-3 h-3" style={{ color: accentHex }} />
              </div>
            </div>
            <div className="flex flex-col">
              <span className="font-display text-xl font-black tracking-tighter uppercase italic leading-none">
                Body Balance <span style={{ color: accentHex }}>Club</span>
              </span>
              <span className="font-sans text-[8px] tracking-[0.2em] uppercase font-bold text-neutral-400">
                BATHINDA
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-6">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className={`font-sans font-semibold text-[11px] uppercase tracking-[0.2em] transition-colors duration-200 ${
                  isDarkMode 
                    ? "text-white/60 hover:text-white" 
                    : "text-neutral-500 hover:text-black"
                }`}
                style={{ activeColor: accentHex } as any}
                onMouseEnter={(e) => {
                  e.currentTarget.style.color = accentHex;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.color = isDarkMode ? "rgba(255, 255, 255, 0.6)" : "#6B7280";
                }}
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Controls & CTA */}
          <div className="hidden lg:flex items-center space-x-4">
            
            {/* Accent Color Switcher */}
            <div className={`flex items-center space-x-1.5 p-1 rounded-none border ${
              isDarkMode ? "bg-[#111111] border-white/10" : "bg-gray-100 border-black/10"
            }`}>
              <button
                onClick={() => setAccentColor("lime")}
                className={`w-3.5 h-3.5 rounded-none bg-electric-lime relative flex items-center justify-center transition-all ${
                  accentColor === "lime" ? "ring-1 ring-white scale-110" : "opacity-40 hover:opacity-100"
                }`}
                title="Electric Lime"
              />
              <button
                onClick={() => setAccentColor("orange")}
                className={`w-3.5 h-3.5 rounded-none bg-neon-orange relative flex items-center justify-center transition-all ${
                  accentColor === "orange" ? "ring-1 ring-white scale-110" : "opacity-40 hover:opacity-100"
                }`}
                title="Neon Orange"
              />
            </div>

            {/* Dark/Light mode theme switch */}
            <button
              onClick={() => setIsDarkMode(!isDarkMode)}
              className={`p-2 rounded-none transition-colors border ${
                isDarkMode 
                  ? "bg-[#111111] border-white/10 text-yellow-400 hover:bg-[#1c1c1c]" 
                  : "bg-gray-100 border-black/10 text-gray-700 hover:bg-gray-200"
              }`}
              title={isDarkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
            >
              {isDarkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            {/* Action Call */}
            <button
              onClick={onOpenTrialModal}
              className={`font-sans font-extrabold text-[11px] uppercase tracking-[0.15em] px-6 py-2.5 rounded-none transition-all duration-300 hover:scale-105 cursor-pointer`}
              style={{
                backgroundColor: accentHex,
                color: "#111111",
              }}
            >
              Book Trial
            </button>
          </div>

          {/* Mobile Hamburguer Toggler */}
          <div className="flex items-center space-x-3 lg:hidden">
            {/* Theme Toggle Mobile */}
            <button
              onClick={() => setIsDarkMode(!isDarkMode)}
              className={`p-2 rounded-lg transition-colors border ${
                isDarkMode 
                  ? "bg-[#161616] border-white/10 text-yellow-400" 
                  : "bg-gray-100 border-black/10 text-gray-700"
              }`}
            >
              {isDarkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            <button
              onClick={() => setIsOpen(!isOpen)}
              className={`p-2 rounded-lg transition-colors ${
                isDarkMode ? "text-white hover:bg-white/5" : "text-black hover:bg-black/5"
              }`}
              id="mobile-menu-toggle"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className={`lg:hidden border-t overflow-hidden ${
              isDarkMode ? "bg-matte-black border-white/5" : "bg-white border-black/5"
            }`}
          >
            <div className="px-4 pt-2 pb-6 space-y-2">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className={`block px-3 py-2.5 rounded-lg font-sans text-base font-semibold tracking-wide transition-colors ${
                    isDarkMode 
                      ? "text-gray-300 hover:text-white hover:bg-white/5" 
                      : "text-gray-600 hover:text-black hover:bg-black/5"
                  }`}
                >
                  {link.name}
                </a>
              ))}
              
              <div className={`h-[1px] my-4 ${isDarkMode ? "bg-white/10" : "bg-black/10"}`} />
              
              {/* Palette Changer Mobile */}
              <div className="flex items-center justify-between px-3 py-2">
                <span className="font-sans text-sm font-medium">Club Highlight Tone</span>
                <div className="flex items-center space-x-3">
                  <button
                    onClick={() => setAccentColor("lime")}
                    className={`flex items-center space-x-1.5 px-3 py-1 rounded-full text-xs font-semibold ${
                      accentColor === "lime" 
                        ? "bg-electric-lime text-black" 
                        : "bg-gray-800 text-gray-400"
                    }`}
                  >
                    <span>LIME</span>
                  </button>
                  <button
                    onClick={() => setAccentColor("orange")}
                    className={`flex items-center space-x-1.5 px-3 py-1 rounded-full text-xs font-semibold ${
                      accentColor === "orange" 
                        ? "bg-neon-orange text-white" 
                        : "bg-gray-800 text-gray-400"
                    }`}
                  >
                    <span>ORANGE</span>
                  </button>
                </div>
              </div>

              {/* Booking CTA Mobile */}
              <div className="pt-3 px-3">
                <button
                  onClick={() => {
                    setIsOpen(false);
                    onOpenTrialModal();
                  }}
                  className="w-full text-center font-sans font-bold text-sm uppercase tracking-widest py-3 rounded-lg block cursor-pointer transition-all active:scale-95"
                  style={{
                    backgroundColor: accentHex,
                    color: "#000000",
                    boxShadow: `0 4px 15px ${accentHex}30`
                  }}
                >
                  Book Free Trial Session
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
