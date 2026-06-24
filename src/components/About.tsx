import React from "react";
import { Check, ShieldAlert, Award, Footprints } from "lucide-react";
import { motion } from "motion/react";

interface AboutProps {
  accentColor: "lime" | "orange";
  isDarkMode: boolean;
}

export default function About({ accentColor, isDarkMode }: AboutProps) {
  const accentHex = accentColor === "lime" ? "#C6FF00" : "#FF6B00";

  const philosophy = [
    {
      title: "Peak Biomechanics",
      desc: "Every single machine in our Bathinda facility is precisely calibrated to match natural orthopedic motion, minimizing joint strain.",
      icon: Award
    },
    {
      title: "Spotless Cleanliness",
      desc: "We follow high-grade sanitization protocols hourly. Clean towels, pristine shower cabins, and air purification are standard.",
      icon: ShieldAlert
    },
    {
      title: "Aura Of Discipline",
      desc: "No distraction, no ego. This is a sanctuary built for members who value silent focus, progress tracking, and strong sweat.",
      icon: Footprints
    }
  ];

  const milestones = [
    { year: "2018", event: "Founded Body Balance Club with a vision of premium unisex fitness in Bathinda." },
    { year: "2021", event: "Expanded to 12,000 sq ft, housing Punjab's first integrated biomechanical recovery steam spa." },
    { year: "2024", event: "Voted #1 Premium Unisex Gym with 100% certified ISSA/Gold's Gym trainers and 150+ 5-star ratings." }
  ];

  return (
    <section id="about" className={`py-24 transition-colors duration-300 ${
      isDarkMode ? "bg-matte-black text-white" : "bg-gray-50 text-matte-black"
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* About Grid (Split Layout) */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Column 1: Cinematic Images Frame */}
          <div className="relative">
            <div className="relative z-10 overflow-hidden rounded-none group">
              <img
                src="https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=800&q=80"
                alt="High-end weights at Body Balance Club"
                className="w-full h-[450px] sm:h-[550px] object-cover filter brightness-[0.7] transform duration-700 hover:scale-105"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent pointer-events-none" />
              
              {/* Badge Overlay */}
              <div className="absolute bottom-6 left-6 right-6 p-6 rounded-none bg-[#111111]/90 backdrop-blur-md border border-white/5">
                <span className="font-display text-lg text-white block tracking-widest uppercase">
                  OUR MOTTO
                </span>
                <p className="font-sans text-sm text-soft-gray mt-1 font-light italic">
                  "True strength is forged when the physical body coordinates flawlessly with a silent, disciplined mind."
                </p>
              </div>
            </div>

            {/* Accent colored border frames */}
            <div 
              className="absolute -top-4 -left-4 w-2/3 h-2/3 border-t-2 border-l-2 -z-0 opacity-40 transition-colors"
              style={{ borderColor: accentHex }}
            />
            <div 
              className="absolute -bottom-4 -right-4 w-2/3 h-2/3 border-b-2 border-r-2 -z-0 opacity-40 transition-colors"
              style={{ borderColor: accentHex }}
            />
          </div>

          {/* Column 2: Content Summary */}
          <div className="flex flex-col space-y-6">
            <span 
              className="font-sans font-extrabold text-xs tracking-widest uppercase"
              style={{ color: accentHex }}
            >
              PREMIUM ATHLETIC SANCTUARY
            </span>
            
            <h2 className={`font-display text-4xl sm:text-5xl leading-none uppercase ${
              isDarkMode ? "text-white" : "text-matte-black"
            }`}>
              THE PREMIER UNISEX PHYSICAL CULTURE CO-WORK OF PUNJAB
            </h2>

            <p className={`font-sans text-base leading-relaxed font-light ${
              isDarkMode ? "text-soft-gray" : "text-gray-600"
            }`}>
              Located at the high-end hub of Bhatti Road, <span className="font-semibold text-white bg-white/5 py-0.5 px-1.5 rounded">Body Balance Club</span> caters to athletes, business professionals, and beginners alike. We understand that fitness isn't merely about perspiration—it's a luxury lifestyle centered on longevity, alignment, and high-performance guidance.
            </p>

            {/* Philosophy List */}
            <div className="pt-4 space-y-5">
              {philosophy.map((item, index) => {
                 const IconComponent = item.icon;
                 return (
                   <div key={index} className="flex items-start space-x-4">
                     <div 
                       className="p-2.5 rounded-none flex-shrink-0 transition-colors"
                       style={{ backgroundColor: `${accentHex}15`, color: accentHex }}
                     >
                       <IconComponent className="w-5 h-5" />
                     </div>
                     <div>
                       <h4 className={`font-sans font-bold text-base ${
                         isDarkMode ? "text-white" : "text-matte-black"
                       }`}>
                         {item.title}
                       </h4>
                       <p className={`font-sans text-sm font-light mt-1 ${
                         isDarkMode ? "text-soft-gray" : "text-gray-600"
                       }`}>
                         {item.desc}
                       </p>
                     </div>
                   </div>
                 );
               })}
            </div>

          </div>

        </div>

        {/* Minimal Timeline Row */}
        <div className={`mt-24 pt-16 border-t ${
          isDarkMode ? "border-white/5" : "border-black/10"
        }`}>
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h3 className={`font-display text-2xl uppercase ${
              isDarkMode ? "text-neutral-300" : "text-neutral-800"
            }`}>
              Our Progression Timeline
            </h3>
            <p className={`font-sans text-xs mt-1 uppercase tracking-widest ${
              isDarkMode ? "text-soft-gray" : "text-gray-500"
            }`}>
              Evolution of Premium Standards in Bathinda
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {milestones.map((milestone, idx) => (
              <div 
                key={idx} 
                className={`p-6 rounded-none border transition-all duration-300 ${
                  isDarkMode 
                    ? "bg-[#111111]/60 border-white/5 hover:border-white/15" 
                    : "bg-white border-black/5 hover:border-black/15 shadow-sm"
                }`}
              >
                <div 
                  className="font-display text-4xl leading-none mb-3 font-semibold"
                  style={{ color: accentHex }}
                >
                  {milestone.year}
                </div>
                <p className={`font-sans text-sm font-light ${
                  isDarkMode ? "text-soft-gray" : "text-gray-600"
                }`}>
                  {milestone.event}
                </p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
