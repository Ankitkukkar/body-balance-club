import React from "react";
import { Flame, ArrowUp, ShieldCheck, Mail, MapPin } from "lucide-react";

interface FooterProps {
  accentColor: "lime" | "orange";
  isDarkMode: boolean;
}

export default function Footer({ accentColor, isDarkMode }: FooterProps) {
  const accentHex = accentColor === "lime" ? "#C6FF00" : "#FF6B00";

  const handleScrollTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className={`pt-20 pb-10 transition-colors border-t duration-300 ${
      isDarkMode 
        ? "bg-[#080808] border-white/5 text-white" 
        : "bg-gray-100 border-black/10 text-matte-black"
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-16">
          
          {/* Col 1: Brand Info (5 Cols) */}
          <div className="md:col-span-5 flex flex-col space-y-5">
            <div className="flex items-center space-x-2">
              <div 
                className="p-1.5 rounded-none"
                style={{ backgroundColor: accentHex }}
              >
                <Flame className="w-5 h-5 text-black" />
              </div>
              <span className="font-display text-2xl tracking-tight uppercase leading-none">
                BODY <span style={{ color: accentHex }}>BALANCE</span> CLINIC
              </span>
            </div>

            <p className="font-sans text-xs font-light text-soft-gray leading-relaxed max-w-sm">
              We operate Bathinda's most advanced luxury gender-neutral physical culture workspace. Engineered for precise bio-metrics, active muscle recovery, and professional performance mentoring.
            </p>

            <div className="flex items-center space-x-4">
              <span className="text-[10px] font-sans font-extrabold uppercase tracking-widest text-[#777]">PARTNERSHIPS:</span>
              <span className="text-[10px] font-mono p-1 border border-white/10 rounded-none font-semibold text-soft-gray">ISSA SPECIALIST</span>
              <span className="text-[10px] font-mono p-1 border border-white/10 rounded-none font-semibold text-soft-gray">GOLDS ACADEMY</span>
            </div>
          </div>

          {/* Col 2: High-end Quick Links (3 Cols) */}
          <div className="md:col-span-3 flex flex-col space-y-4">
            <h5 className="font-sans font-bold text-xs uppercase tracking-wider text-neutral-400">Club Portals</h5>
            
            <ul className="space-y-2">
              {[
                { name: "About Philosophy", href: "#about" },
                { name: "Amenities & Grid", href: "#gallery" },
                { name: "12 Fitness Portals", href: "#services" },
                { name: "Success Case Studies", href: "#transformations" },
                { name: "Investment Passports", href: "#pricing" }
              ].map((link, idx) => (
                <li key={idx}>
                  <a 
                    href={link.href}
                    className="font-sans text-xs font-light text-soft-gray hover:text-white transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Direct contact details (4 Cols) */}
          <div className="md:col-span-4 flex flex-col space-y-4">
            <h5 className="font-sans font-bold text-xs uppercase tracking-wider text-neutral-400">Security Clearance</h5>
            
            <div className="flex items-start space-x-3 text-xs font-light text-soft-gray">
              <MapPin className="w-4 h-4 text-neutral-500 mt-0.5 flex-shrink-0" />
              <span>Bhatti Road, near Model Town Sector, Bathinda, Punjab, 151001</span>
            </div>

            <div className="flex items-center space-x-3 text-xs font-light text-soft-gray">
              <Mail className="w-4 h-4 text-neutral-500 flex-shrink-0" />
              <span>desk@bodybalanceclub.in</span>
            </div>

            <div className="pt-2 flex items-center space-x-2">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span className="text-[10px] font-sans uppercase font-bold text-emerald-400 tracking-wider">
                Authorized Certified Safe Workspace
              </span>
            </div>
          </div>

        </div>

        {/* Bottom copyright row */}
        <div className={`pt-8 border-t flex flex-col sm:flex-row items-center justify-between gap-4 ${
          isDarkMode ? "border-white/5" : "border-black/5"
        }`}>
          
          <span className="font-sans text-[10px] font-light text-gray-500">
            © {new Date().getFullYear()} Body Balance Club Bathinda. All rights reserved. 
            <span className="ml-2 font-mono text-[9px] text-[#444] hidden sm:inline">BUILD.PREMIUM.V1</span>
          </span>

          {/* Scroll to Top */}
          <button
            onClick={handleScrollTop}
            className={`p-2.5 rounded-none border transition-colors flex items-center space-x-1.5 focus:outline-none cursor-pointer ${
              isDarkMode 
                ? "bg-[#111111] border-white/5 text-white hover:bg-neutral-800" 
                : "bg-white border-black/10 text-black hover:bg-gray-100"
            }`}
            title="Scroll back to top"
          >
            <span className="font-sans text-[10px] font-bold uppercase tracking-widest">TO TOP</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>

        </div>

      </div>
    </footer>
  );
}
