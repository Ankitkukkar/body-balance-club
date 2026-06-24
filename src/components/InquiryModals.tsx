import React, { useState } from "react";
import { X, Calendar, User, Phone, CheckCircle2, Sparkles } from "lucide-react";

interface InquiryModalProps {
  isOpen: boolean;
  onClose: () => void;
  accentColor: "lime" | "orange";
  isDarkMode: boolean;
  initialPlanName?: string; // If pre-selected via pricing cards
}

export default function InquiryModal({
  isOpen,
  onClose,
  accentColor,
  isDarkMode,
  initialPlanName = "Free Trial Session"
}: InquiryModalProps) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [slot, setSlot] = useState("morning");
  const [plan, setPlan] = useState(initialPlanName);
  const [isSuccess, setIsSuccess] = useState(false);

  const accentHex = accentColor === "lime" ? "#C6FF00" : "#FF6B00";

  // Retain selection sync
  React.useEffect(() => {
    if (initialPlanName) {
      setPlan(initialPlanName);
    }
  }, [initialPlanName]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !phone) {
      alert("Please provide your name and active phone number.");
      return;
    }
    // Simulate API dispatch or callback
    setIsSuccess(true);
  };

  const handleReset = () => {
    setName("");
    setPhone("");
    setSlot("morning");
    setIsSuccess(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 backdrop-blur-md bg-black/80">
      
      {/* Outer container */}
      <div 
        className={`relative w-full max-w-md overflow-hidden rounded-none border shadow-2xl transition-all ${
          isDarkMode 
            ? "bg-[#0c0c0c] border-white/10 text-white" 
            : "bg-white border-black/15 text-matte-black"
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Closed Button */}
        <button
          onClick={handleReset}
          className="absolute top-4 right-4 p-2 rounded-none bg-[#111111]/30 hover:bg-[#111111]/75 text-white z-50 border border-white/5"
        >
          <X className="w-4 h-4" />
        </button>

        {isSuccess ? (
          <div className="p-8 text-center flex flex-col items-center justify-center py-16 space-y-6">
            <div 
              className="p-4 rounded-none"
              style={{ backgroundColor: `${accentHex}15` }}
            >
              <CheckCircle2 className="w-12 h-12" style={{ color: accentHex }} />
            </div>

            <div className="space-y-2">
              <h3 className="font-display text-3xl uppercase tracking-wide">Spot Secured!</h3>
              <p className="font-sans text-xs text-soft-gray max-w-sm font-light">
                Congratulations <strong className="text-white">{name}</strong>, your spot for <strong className="text-white">{plan}</strong> has been provisionally scheduled.
              </p>
            </div>

            <div className={`p-4 rounded-none w-full border ${
              isDarkMode ? "bg-black/40 border-white/5" : "bg-gray-100 border-black/5"
            }`}>
              <div className="flex justify-between text-xs">
                <span className="text-[#888] font-medium">Session Slot:</span>
                <span className="font-bold uppercase tracking-wider text-white" style={{ color: accentHex }}>
                  {slot.toUpperCase()} PREFERENCE
                </span>
              </div>
            </div>

            <p className="font-sans text-[10px] text-gray-500 font-light max-w-xs leading-relaxed">
              *A Body Balance Club advisor will call your terminal (+91-{phone}) within 60 minutes to confirm your active slot!
            </p>

            <button
              onClick={handleReset}
              className="w-full py-4 text-xs font-sans font-extrabold uppercase tracking-widest text-[#111111] rounded-none transition-transform active:scale-95"
              style={{ backgroundColor: accentHex }}
            >
              Back to Club Page
            </button>
          </div>
        ) : (
          <div className="p-8">
            
            {/* Header description */}
            <div className="mb-6 pb-4 border-b border-white/5 flex items-center space-x-3">
              <div className="p-2 bg-neutral-900 rounded-none">
                <Calendar className="w-5 h-5" style={{ color: accentHex }} />
              </div>
              <div>
                <span className="font-sans text-[9px] font-extrabold tracking-widest text-soft-gray block">
                  LOCK IN SEATS PORTAL
                </span>
                <h3 className="font-display text-2xl uppercase tracking-wide leading-none mt-1">
                  SECURE YOUR PORT
                </h3>
              </div>
            </div>

            {/* Trial Form logic */}
            <form onSubmit={handleSubmit} className="space-y-4">
              
              {/* Type Category Selection sync */}
              <div>
                <label className="block font-sans font-bold text-[10px] uppercase tracking-wider mb-2 text-soft-gray">
                  Selected Passport
                </label>
                <select
                  value={plan}
                  onChange={(e) => setPlan(e.target.value)}
                  className={`w-full p-3.5 rounded-none border font-sans text-xs focus:outline-none ${
                    isDarkMode 
                      ? "bg-black text-white border-white/10" 
                      : "bg-gray-100 text-black border-black/10"
                  }`}
                >
                  <option value="Free Trial Session" className="bg-matte-black text-white">Free Introductory Trial Session</option>
                  <option value="Premium Monthly" className="bg-matte-black text-white">Premium Monthly Membership (₹2,500/mo)</option>
                  <option value="Elite Quarterly" className="bg-matte-black text-white">Elite Quarterly Member (₹6,500/3mo)</option>
                  <option value="Championship Annual" className="bg-matte-black text-white">Championship Annual Pass (₹18,000/yr)</option>
                  <option value="12-Session Core Transformation" className="bg-matte-black text-white">1-on-1 PT: 12-Session Base (₹8,000)</option>
                  <option value="Elite 3-Month Championship Prep" className="bg-matte-black text-white">1-on-1 PT: 3-Month Championship (₹22,000)</option>
                </select>
              </div>

              {/* Name Block */}
              <div>
                <label className="block font-sans font-bold text-[10px] uppercase tracking-wider mb-2 text-soft-gray">
                  Full Name *
                </label>
                <div className="relative">
                  <User className="absolute left-3.5 top-1/2 transform -translate-y-1/2 w-4 h-4 text-neutral-600" />
                  <input
                    required
                    type="text"
                    placeholder="e.g. Gurpreet Dhillon"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className={`w-full pl-10 pr-4 py-3.5 rounded-none border font-sans text-xs focus:outline-none transition-colors ${
                      isDarkMode
                        ? "bg-black/60 border-white/10 text-white placeholder-gray-600 focus:border-white/20"
                        : "bg-gray-100 border-black/10 text-black placeholder-gray-400 focus:border-black/20"
                    }`}
                  />
                </div>
              </div>

              {/* Contact Block */}
              <div>
                <label className="block font-sans font-bold text-[10px] uppercase tracking-wider mb-2 text-soft-gray">
                  Phone Number *
                </label>
                <div className="relative">
                  <Phone className="absolute left-3.5 top-1/2 transform -translate-y-1/2 w-4 h-4 text-neutral-600" />
                  <input
                    required
                    type="tel"
                    placeholder="e.g. +91 XXXXX-XXXXX"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className={`w-full pl-10 pr-4 py-3.5 rounded-none border font-sans text-xs focus:outline-none transition-colors ${
                      isDarkMode
                        ? "bg-black/60 border-white/10 text-white placeholder-gray-600 focus:border-white/20"
                        : "bg-gray-100 border-black/10 text-black placeholder-gray-400 focus:border-black/20"
                    }`}
                  />
                </div>
              </div>

              {/* Prefer Slot selection */}
              <div>
                <label className="block font-sans font-bold text-[10px] uppercase tracking-wider mb-2 text-soft-gray">
                  Preferred Session Timing
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { key: "morning", label: "Morning (5AM - 11AM)" },
                    { key: "afternoon", label: "Noon (11AM - 4PM)" },
                    { key: "evening", label: "Evening (4PM - 10PM)" }
                  ].map((sl) => (
                    <button
                      key={sl.key}
                      type="button"
                      onClick={() => setSlot(sl.key)}
                      className={`py-2 px-1 rounded-none text-[9px] font-sans font-bold uppercase tracking-wide border text-center transition-colors cursor-pointer ${
                        slot === sl.key
                          ? isDarkMode ? "bg-white text-black border-transparent" : "bg-black text-white border-transparent"
                          : isDarkMode ? "bg-black/40 border-white/5 text-gray-400 hover:text-white" : "bg-gray-100 border-black/5 text-gray-600 hover:text-black"
                      }`}
                      style={slot === sl.key ? { backgroundColor: accentHex, color: "#111111" } : {}}
                    >
                      {sl.key}
                    </button>
                  ))}
                </div>
              </div>

              {/* Notice text */}
              <div className="flex items-start space-x-2 bg-amber-500/10 text-amber-500 p-3 rounded-none text-[10px] font-light leading-relaxed border border-amber-500/10">
                <Sparkles className="w-3.5 h-3.5 flex-shrink-0 mt-0.5" />
                <span>By reserving here, your trial booking is 100% free with no contract obligations. Bring sports shoes & towel.</span>
              </div>

              {/* Submit CTA */}
              <div className="pt-4">
                <button
                  type="submit"
                  className="w-full py-4 text-xs font-sans font-extrabold uppercase tracking-widest text-[#111111] rounded-none shadow-xl transition-all active:scale-95 cursor-pointer text-center"
                  style={{ 
                    backgroundColor: accentHex,
                    boxShadow: `0 4px 15px ${accentHex}25`
                  }}
                >
                  Verify Booking Slot
                </button>
              </div>

            </form>

          </div>
        )}

      </div>
    </div>
  );
}
