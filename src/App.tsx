import React, { useState, useEffect } from "react";
import { MessageSquare, CalendarRange, Star, ArrowUp } from "lucide-react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Services from "./components/Services";
import Trainers from "./components/Trainers";
import Gallery from "./components/Gallery";
import Testimonials from "./components/Testimonials";
import Pricing from "./components/Pricing";
import BMICalculator from "./components/BMICalculator";
import Transformations from "./components/Transformations";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import InquiryModal from "./components/InquiryModals";

export default function App() {
  const [accentColor, setAccentColor] = useState<"lime" | "orange">("lime");
  const [isDarkMode, setIsDarkMode] = useState<boolean>(true);
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [modalPlan, setModalPlan] = useState<string>("Free Trial Session");
  const [showWhatsAppPing, setShowWhatsAppPing] = useState<boolean>(true);

  // Sync background layout with dark/light transitions
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add("dark");
      document.body.style.backgroundColor = "#0B0B0B";
    } else {
      document.documentElement.classList.remove("dark");
      document.body.style.backgroundColor = "#FFFFFF";
    }
  }, [isDarkMode]);

  const handleOpenTrialModal = () => {
    setModalPlan("Free Trial Session");
    setIsModalOpen(true);
  };

  const handleOpenInquiryWithPlan = (planName: string) => {
    setModalPlan(planName);
    setIsModalOpen(true);
  };

  const handleWhatsAppClick = () => {
    setShowWhatsAppPing(false);
    window.open(
      "https://wa.me/919876543210?text=Hi%20Body%20Balance%20Club!%20I'm%20interested%20in%20a%20personal%20tour%20of%20your%20Bhatti%20Road%20facility.",
      "_blank"
    );
  };

  const accentHex = accentColor === "lime" ? "#C6FF00" : "#FF6B00";

  return (
    <div className={`min-h-screen transition-colors duration-300 font-sans antialiased selection:bg-neutral-800 selection:text-white ${
      isDarkMode ? "bg-matte-black text-white" : "bg-white text-matte-black"
    }`}>
      
      {/* Structural Headers */}
      <Navbar
        accentColor={accentColor}
        setAccentColor={setAccentColor}
        isDarkMode={isDarkMode}
        setIsDarkMode={setIsDarkMode}
        onOpenTrialModal={handleOpenTrialModal}
      />

      {/* Main Structural Framework Layout */}
      <main className="relative">
        
        {/* 1. Cinematic Hero Canvas */}
        <Hero
          accentColor={accentColor}
          isDarkMode={isDarkMode}
          onOpenTrialModal={handleOpenTrialModal}
          onJoinClick={() => handleOpenInquiryWithPlan("Elite Quarterly")}
        />

        {/* 2. Philosophy & About Grid */}
        <About 
          accentColor={accentColor} 
          isDarkMode={isDarkMode} 
        />

        {/* 3. 12 Integrated Services Cards */}
        <Services
          accentColor={accentColor}
          isDarkMode={isDarkMode}
          onOpenTrialModal={handleOpenTrialModal}
        />

        {/* 4. Certified Coach profiles */}
        <Trainers 
          accentColor={accentColor} 
          isDarkMode={isDarkMode} 
        />

        {/* 5. Isometric Infrastructure Gallery */}
        <Gallery 
          accentColor={accentColor} 
          isDarkMode={isDarkMode} 
        />

        {/* 6. Rating scoreboard */}
        <Testimonials 
          accentColor={accentColor} 
          isDarkMode={isDarkMode} 
        />

        {/* 7. Membership investment tables */}
        <Pricing
          accentColor={accentColor}
          isDarkMode={isDarkMode}
          onOpenInquiryModal={handleOpenInquiryWithPlan}
        />

        {/* 8. BMI Metric Calculators */}
        <BMICalculator 
          accentColor={accentColor} 
          isDarkMode={isDarkMode} 
        />

        {/* 9. Success Sliders */}
        <Transformations 
          accentColor={accentColor} 
          isDarkMode={isDarkMode} 
        />

        {/* 10. Contact coordinates */}
        <Contact 
          accentColor={accentColor} 
          isDarkMode={isDarkMode} 
        />

      </main>

      {/* Corporate footer grids */}
      <Footer 
        accentColor={accentColor} 
        isDarkMode={isDarkMode} 
      />

      {/* Floating Global Micro CTA - WhatsApp speed dial overlay with notification ping */}
      <div className="fixed bottom-6 right-6 z-45 flex flex-col items-end space-y-3">
        {showWhatsAppPing && (
          <div className="bg-[#111111] text-white text-[10px] uppercase font-sans font-bold tracking-widest px-3.5 py-2 rounded shadow-2xl border border-white/10 relative animate-bounce max-w-xs text-center flex items-center space-x-1">
            <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-ping mr-1" />
            <span>Chat support live</span>
          </div>
        )}
        
        <button
          onClick={handleWhatsAppClick}
          className="w-14 h-14 bg-emerald-500 hover:bg-emerald-600 text-white rounded-full flex items-center justify-center shadow-2xl transition-all duration-300 transform hover:scale-110 active:scale-95 cursor-pointer relative"
          title="Direct WhatsApp Helpline"
        >
          <MessageSquare className="w-6 h-6 text-white" />
          
          {/* Notification red dot identifier */}
          {showWhatsAppPing && (
            <span className="absolute top-1 right-1 w-3 h-3 bg-red-500 rounded-full border-2 border-emerald-500 animate-pulse" />
          )}
        </button>
      </div>

      {/* Membership and Trial Registration Modal overlay cascade */}
      <InquiryModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        accentColor={accentColor}
        isDarkMode={isDarkMode}
        initialPlanName={modalPlan}
      />

    </div>
  );
}
