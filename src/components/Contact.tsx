import React, { useState } from "react";
import { MapPin, Phone, MessageSquareCode, Clock, Instagram, CheckCircle } from "lucide-react";

interface ContactProps {
  accentColor: "lime" | "orange";
  isDarkMode: boolean;
}

export default function Contact({ accentColor, isDarkMode }: ContactProps) {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    topic: "membership-inquiry",
    message: "",
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const accentHex = accentColor === "lime" ? "#C6FF00" : "#FF6B00";

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone) {
      alert("Please provide at least your full name and contact number.");
      return;
    }
    // Simulate API storage or dispatch
    setIsSubmitted(true);
    setFormData({ name: "", phone: "", topic: "membership-inquiry", message: "" });
  };

  return (
    <section id="contact" className={`py-24 transition-colors duration-300 ${
      isDarkMode ? "bg-matte-black text-white" : "bg-white text-matte-black"
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Core Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          
          {/* Column 1: Info panel + hours + map (7 Cols) */}
          <div className="lg:col-span-7 space-y-10">
            <div>
              <span 
                className="font-sans font-extrabold text-xs tracking-widest uppercase"
                style={{ color: accentHex }}
              >
                LOCATE THE SANCTUARY
              </span>
              <h2 className="font-display text-4xl sm:text-5xl uppercase leading-none mt-2">
                COME TRAIN ON BHATTI ROAD
              </h2>
              <p className={`font-sans text-sm font-light mt-4 max-w-xl ${
                isDarkMode ? "text-soft-gray" : "text-gray-600"
			  }`}>
                Our physical facility is centrally located in the premium commercial hub of Bhatti Road, Bathinda. Open early and closing late for your convenience.
              </p>
            </div>

            {/* Micro Details Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              
              {/* Address */}
              <div className="flex items-start space-x-4">
                <div 
                  className="p-3 rounded-none flex-shrink-0"
                  style={{ backgroundColor: `${accentHex}15`, color: accentHex }}
                >
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h4 className={`font-sans font-bold text-sm uppercase tracking-wide`}>Club Headquarters</h4>
                  <p className={`font-sans text-xs font-light mt-1.5 leading-relaxed ${
                    isDarkMode ? "text-soft-gray" : "text-gray-600"
                  }`}>
                    Body Balance Club,<br />
                    Near Model Town, Bhatti Road,<br />
                    Bathinda, Punjab - 151001
                  </p>
                </div>
              </div>

              {/* Operating Hours */}
              <div className="flex items-start space-x-4">
                <div 
                  className="p-3 rounded-none flex-shrink-0"
                  style={{ backgroundColor: `${accentHex}15`, color: accentHex }}
                >
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <h4 className={`font-sans font-bold text-sm uppercase tracking-wide`}>Operating Hours</h4>
                  <p className={`font-sans text-xs font-light mt-1.5 leading-relaxed ${
                    isDarkMode ? "text-soft-gray" : "text-gray-600"
                  }`}>
                    <strong className="text-white">Mon — Sat:</strong> 5:00 AM – 10:00 PM<br />
                    <strong className="text-white">Sunday:</strong> 6:00 AM – 12:00 PM<br />
                    <span className="text-[10px] text-amber-500 font-bold">*Sunday: Steam & Sauna rest loops only</span>
                  </p>
                </div>
              </div>

              {/* Secure Phone Calls */}
              <div className="flex items-start space-x-4">
                <div 
                  className="p-3 rounded-none flex-shrink-0"
                  style={{ backgroundColor: `${accentHex}15`, color: accentHex }}
                >
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <h4 className={`font-sans font-bold text-sm uppercase tracking-wide`}>Phone Support</h4>
                  <a 
                    href="tel:+919876543210" 
                    className={`font-sans text-xs font-bold mt-1.5 block hover:underline transition-all`}
                    style={{ color: accentHex }}
                  >
                    +91 98765 43210 (Desk Support)
                  </a>
                  <span className="text-[10px] text-gray-500 font-light">Direct desk coordination services</span>
                </div>
              </div>

              {/* WhatsApp direct routing */}
              <div className="flex items-start space-x-4">
                <div 
                  className="p-3 rounded-none flex-shrink-0"
                  style={{ backgroundColor: `${accentHex}15`, color: accentHex }}
                >
                  <MessageSquareCode className="w-5 h-5" />
                </div>
                <div>
                  <h4 className={`font-sans font-bold text-sm uppercase tracking-wide`}>WhatsApp Speedline</h4>
                  <a 
                    href="https://wa.me/919876543210?text=Hi%20Body%20Balance%20Club!%20I%20want%20to%20inquire%20about%2520memberships." 
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-sans text-xs font-bold text-emerald-400 mt-1.5 block hover:underline"
                  >
                    Chat with Desk Support on WhatsApp
                  </a>
                  <span className="text-[10px] text-gray-500 font-light">Response average: ~10 minutes</span>
                </div>
              </div>

            </div>

            {/* Embedded maps Iframe - properly stylized for dark luxury theme */}
            <div className="relative rounded-none overflow-hidden border border-white/5 h-[230px] sm:h-[280px]">
              {/* Bathinda Punjab Bhatti Road dynamic Google Map marker template */}
              <iframe
                title="Body Balance Club Location Map"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d13778.650893393963!2d74.9458925!3d30.2201888!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x391732eb8d8677c7%3A0xe981eb6cda84f183!2sBhatti%20Road%20Bathinda!5e0!3m2!1sen!2sin!4v1700000000000"
                width="100%"
                height="100%"
                style={{ border: 0, filter: isDarkMode ? "invert(90%) hue-rotate(180deg) grayscale(100%) brightness(0.65) contrast(1.1)" : "none" }}
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          {/* Column 2: Interactive inquiry card / Direct contact form (5 Cols) */}
          <div className="lg:col-span-5">
            <div className={`p-8 rounded-none border relative overflow-hidden ${
              isDarkMode ? "bg-[#111111] border-white/10" : "bg-white border-black/5 shadow-lg"
            }`}>
              
              {/* Back decoration light */}
              <div 
                className="absolute w-32 h-32 rounded-full blur-3xl opacity-10 pointer-events-none -z-0"
                style={{ backgroundColor: accentHex, top: "-20px", right: "-20px" }}
              />

              <div className="mb-6 pb-4 border-b border-white/5 z-10 relative">
                <span className="font-sans text-[10px] font-extrabold uppercase tracking-widest text-[#888]">
                  MEMBERSHIP INQUIRY PORTAL
                </span>
                <h3 className={`font-display text-2xl uppercase mt-1 ${
                  isDarkMode ? "text-white" : "text-black"
                }`}>
                  SECURE YOUR COMPONENT
                </h3>
              </div>

              {isSubmitted ? (
                <div className="py-12 text-center flex flex-col items-center justify-center space-y-4">
                  <CheckCircle className="w-14 h-14 text-emerald-400" />
                  <h4 className="font-display text-2xl uppercase text-white">INQUIRY DISPATCHED!</h4>
                  <p className="font-sans text-xs text-soft-gray font-light max-w-sm">
                    Thank you. Your reference ticket was queued safely. An elite advisor will reach out to your phone via call or WhatsApp message within business cycles.
                  </p>
                  <button
                    onClick={() => setIsSubmitted(false)}
                    className="mt-6 px-5 py-2.5 bg-neutral-800 text-white hover:bg-neutral-750 font-sans text-xs font-bold uppercase tracking-widest rounded-none"
                  >
                    Submit New Ticket
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5 z-10 relative">
                  
                  {/* Name field */}
                  <div>
                    <label className={`block font-sans font-bold text-[10px] uppercase tracking-wider mb-2 ${
                      isDarkMode ? "text-gray-300" : "text-gray-700 font-semibold"
                    }`}>
                      Full Legal Name *
                    </label>
                    <input
                      required
                      type="text"
                      name="name"
                      placeholder="e.g. Navjot Singh"
                      value={formData.name}
                      onChange={handleInputChange}
                      className={`w-full p-3.5 rounded-none border font-sans text-xs focus:outline-none transition-colors ${
                        isDarkMode
                          ? "bg-black/60 border-white/10 text-white placeholder-gray-600 focus:border-white/20"
                          : "bg-gray-100 border-black/5 text-black placeholder-gray-400 focus:border-black/20"
                      }`}
                    />
                  </div>

                  {/* Phone field */}
                  <div>
                    <label className={`block font-sans font-bold text-[10px] uppercase tracking-wider mb-2 ${
                      isDarkMode ? "text-gray-300" : "text-gray-700 font-semibold"
                    }`}>
                      Phone Contact Number *
                    </label>
                    <input
                      required
                      type="tel"
                      name="phone"
                      placeholder="e.g. +91 98765-XXXXX"
                      value={formData.phone}
                      onChange={handleInputChange}
                      className={`w-full p-3.5 rounded-none border font-sans text-xs focus:outline-none transition-colors ${
                        isDarkMode
                          ? "bg-black/60 border-white/10 text-white placeholder-gray-600 focus:border-white/20"
                          : "bg-gray-100 border-black/5 text-black placeholder-gray-400 focus:border-black/20"
                      }`}
                    />
                  </div>

                  {/* Topic Select */}
                  <div>
                    <label className={`block font-sans font-bold text-[10px] uppercase tracking-wider mb-2 ${
                      isDarkMode ? "text-gray-300" : "text-gray-700 font-semibold"
                    }`}>
                      Primary Focus Area
                    </label>
                    <select
                      name="topic"
                      value={formData.topic}
                      onChange={handleInputChange}
                      className={`w-full p-3.5 rounded-none border font-sans text-xs focus:outline-none focus:border-white/20 ${
                        isDarkMode 
                          ? "bg-black text-white border-white/10" 
                          : "bg-gray-100 text-black border-black/5"
                      }`}
                    >
                      <option value="membership-inquiry" className="bg-matte-black text-white">General Club Membership Portal</option>
                      <option value="personal-training" className="bg-matte-black text-white">Elite 1-on-1 Personal Training</option>
                      <option value="trial-booking" className="bg-matte-black text-white">Trial Session Spot Check</option>
                      <option value="diet-advice" className="bg-matte-black text-white">Nutrition / Biomechanical consultation</option>
                    </select>
                  </div>

                  {/* Optional message */}
                  <div>
                    <label className={`block font-sans font-bold text-[10px] uppercase tracking-wider mb-2 ${
                      isDarkMode ? "text-gray-300" : "text-gray-700 font-semibold"
                    }`}>
                      Additional Goals / Requirements (Optional)
                    </label>
                    <textarea
                      name="message"
                      rows={3}
                      placeholder="e.g. Looking for weight-recomposition. Available at morning slots..."
                      value={formData.message}
                      onChange={handleInputChange}
                      className={`w-full p-3.5 rounded-none border font-sans text-xs focus:outline-none transition-colors ${
                        isDarkMode
                          ? "bg-black/60 border-white/10 text-white placeholder-gray-600 focus:border-white/20"
                          : "bg-gray-100 border-black/5 text-black placeholder-gray-400 focus:border-black/20"
                      }`}
                    />
                  </div>

                  {/* Submit Button */}
                  <div className="pt-3">
                    <button
                      type="submit"
                      className="w-full py-4 font-sans font-extrabold text-xs uppercase tracking-widest text-[#111111] transition-transform active:scale-95 cursor-pointer rounded-none"
                      style={{
                        backgroundColor: accentHex,
                        boxShadow: `0 4px 15px ${accentHex}25`
                      }}
                    >
                      Disperse Ticket
                    </button>
                    <span className="block font-sans text-[9px] text-[#888] font-light text-center mt-2">
                      *By submitting, you agree to receive fitness dispatch guidelines in Bathinda
                    </span>
                  </div>

                </form>
              )}

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
