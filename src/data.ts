import { Service, Trainer, GalleryItem, Testimonial, PricingPlan, PersonalTrainingPackage, TransformationStory } from "./types";

export const SERVICES: Service[] = [
  {
    id: "weight-training",
    title: "Elite Weight Training",
    description: "Premium biomechanically engineered plate-loaded machines and free weights to develop pure strength and muscle hypertrophy.",
    iconName: "Dumbbell",
    tag: "STRENGTH"
  },
  {
    id: "crossfit",
    title: "Championship CrossFit",
    description: "High-intensity metabolic conditioning, Olympic lifting, and functional gymnastics led by certified CF coaches.",
    iconName: "Flame",
    tag: "ATHLETICISM"
  },
  {
    id: "hiit",
    title: "Tabata & HIIT Loops",
    description: "Explosive interval-based cardio designs engineered to spike your VO2 max and burn calories up to 24 hours post-workout.",
    iconName: "Zap",
    tag: "ENDURANCE"
  },
  {
    id: "personal-training",
    title: "1-on-1 Elite Coaching",
    description: "Bespoke biomechanics analysis, weekly custom programming, posture correction, and hyper-targeted nutritional guidance.",
    iconName: "Crown",
    tag: "PREMIUM"
  },
  {
    id: "zumba-aerobics",
    title: "Zumba & Aerobics",
    description: "High-energy rhythmic cardiovascular routines that integrate upbeat dynamic choreography for fat-burning community sessions.",
    iconName: "Music",
    tag: "ENERGY"
  },
  {
    id: "yoga-pilates",
    title: "Zen Yoga & Pilates",
    description: "Vinyasa, core powerhouse matwork, and flexibility programs focusing heavily on mindfulness, breathing, and spinal alignment.",
    iconName: "Compass",
    tag: "BALANCE"
  },
  {
    id: "kickboxing",
    title: "Combat Kickboxing",
    description: "Striking drills, shadow work, heavy-bag intervals, and raw partner combinations to foster self-defense and explosive reflexes.",
    iconName: "Swords",
    tag: "COMBAT"
  },
  {
    id: "cycling",
    title: "Immersive Cycling Studio",
    description: "Rhythm-based and performance-tracked indoor cycling with customized projection systems and thunderous sound system.",
    iconName: "Bike",
    tag: "CARDIO"
  },
  {
    id: "nutrition-consulting",
    title: "Nutrition Consulting",
    description: "Personalized macros profiling, custom grocery checklists, and realistic metabolic adaptations for permanent transformation.",
    iconName: "Apple",
    tag: "CORNERSTONE"
  },
  {
    id: "spa-sauna",
    title: "Recovery Spa & Steam",
    description: "Dry Swedish sauna and high-pressure steam rooms designed to optimize muscle blood flow, drain lactic acid, and relax.",
    iconName: "ShowerHead",
    tag: "RECOVERY"
  }
];

export const TRAINERS: Trainer[] = [
  {
    id: "gurpreet",
    name: "Gurpreet Singh (Founder)",
    role: "Head Strength Coach & Biomechanics Specialist",
    experience: "12+ Years Experience",
    specialization: ["Bodybuilding Prep", "Powerlifting Coaching", "Post-Injury Rehab"],
    certifications: ["Gold's Gym Academy Certified", "ISSA Master Trainer", "Rehab Biomechanics certified"],
    imageUrl: "https://images.unsplash.com/photo-1567013127542-490d757e51fc?auto=format&fit=crop&w=500&h=600&q=80",
    instagram: "https://instagram.com/bodybalanceclub_bathinda"
  },
  {
    id: "simran",
    name: "Simran Kaur",
    role: "Lead HIIT & Athletic Conditioning Coach",
    experience: "6+ Years Experience",
    specialization: ["Female Dynamic Fat Loss", "Athletic Conditioning", "CrossFit Levels I & II"],
    certifications: ["ACE Personal Trainer Certified", "CrossFit L2 Coach", "Functional Movement Screen (FMS)"],
    imageUrl: "https://images.unsplash.com/photo-1548690312-e3b507d8c110?auto=format&fit=crop&w=500&h=600&q=80",
    instagram: "https://instagram.com/bodybalanceclub_bathinda"
  },
  {
    id: "raman",
    name: "Raman Sidhu",
    role: "Strength & Conditioning Specialist",
    experience: "8+ Years Experience",
    specialization: ["Hypertrophy Mechanics", "Olympic Weightlifting", "Kettlebell Flows"],
    certifications: ["NSCA Certified Strength & Conditioning Specialist (CSCS)", "EKFA Level 1 & 2 Kettlebell"],
    imageUrl: "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?auto=format&fit=crop&w=500&h=600&q=80",
    instagram: "https://instagram.com/bodybalanceclub_bathinda"
  },
  {
    id: "priya",
    name: "Priya Sharma",
    role: "Mindfulness Master & Aerobics Director",
    experience: "5+ Years Experience",
    specialization: ["Power Yoga", "Pilates Reformer", "Zumba Routine Design"],
    certifications: ["RYT-500 Yoga Alliance Registered Coach", "Classic Zumba® License", "Mat Pilates Prof."],
    imageUrl: "https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=500&h=600&q=80",
    instagram: "https://instagram.com/bodybalanceclub_bathinda"
  }
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "gal-1",
    title: "Premium Heavy Loading Zone",
    category: "workout",
    imageUrl: "https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "gal-2",
    title: "High-End Cardio Area",
    category: "cardio",
    imageUrl: "https://images.unsplash.com/photo-1578762560072-15a088773365?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "gal-3",
    title: "Functional Training & CrossFit Turf",
    category: "functional",
    imageUrl: "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "gal-4",
    title: "Recover Swedish Steam & Dry Sauna",
    category: "spa",
    imageUrl: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "gal-5",
    title: "Elite Biomechanical Leg Machines",
    category: "workout",
    imageUrl: "https://images.unsplash.com/photo-1637666062717-1c6bcab4a4ed?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "gal-6",
    title: "Sleek Overhead Heavy Lifting Bar",
    category: "functional",
    imageUrl: "https://images.unsplash.com/photo-1517963879433-6ad2b056d712?auto=format&fit=crop&w=800&q=80"
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "test-1",
    name: "Navjot Brar",
    role: "Local Business Owner",
    rating: 5,
    text: "Body Balance Club completely shattered my assumptions about hybrid gym spaces. The equipment is absolutely world-class—each biomechanically optimized, with plates that are clean and plentiful. The community is supportive and highly disciplined.",
    tag: "High-End Equipment"
  },
  {
    id: "test-2",
    name: "Arjan Dhillon",
    role: "Software Developer",
    rating: 5,
    text: "The expert trainers here are highly technical in their instructions. No guesswork or generic planning. Coach Gurpreet helped change my posture and corrected my deadlift form. Absolute premium standard in Bathinda!",
    tag: "Expert Trainers"
  },
  {
    id: "test-3",
    name: "Amritpal Sandhu",
    role: "Professional Powerlifter",
    rating: 5,
    text: "Incredible atmosphere! Spotless floor plan, wonderful lighting, dry sauna for direct recovery, and a massive platform layout for heavy lifting. It's safe to say there is no other fitness facility in Bathinda that matches this elite standard.",
    tag: "Cleanliness & Aura"
  }
];

export const PRICING_PLANS: PricingPlan[] = [
  {
    id: "monthly",
    name: "Premium Monthly",
    price: "₹2,500",
    period: "month",
    subtitle: "Perfect for starting your active lifestyle routine",
    features: [
      "Access to all Premium strength machinery",
      "Dynamic Cardio Arena with premium treadmills",
      "Complimentary Lockers & Steam Room access (twice/wk)",
      "Initial full biomechanics review by trainers",
      "High-speed Gym Wi-Fi & Lounge Area"
    ],
    popular: false,
    accent: "orange"
  },
  {
    id: "quarterly",
    name: "Elite Quarterly",
    price: "₹6,500",
    period: "3 months",
    subtitle: "Build strong consistency & positive lifestyle habits",
    features: [
      "All Premium benefits with unlimited facilities",
      "Unlimited Steam & Sauna Post-recovery access",
      "2 Bio-electrical Impedance Body Composition Analyser charts",
      "Custom Macro Blueprint nutritional setup",
      "Access to group CrossFit & HIIT morning routines"
    ],
    popular: true,
    accent: "lime"
  },
  {
    id: "yearly",
    name: "Championship Annual",
    price: "₹18,000",
    period: "12 months",
    subtitle: "The ultimate pathway to permanent lifestyle transformation",
    features: [
      "A complete year of Elite structural programming",
      "Priority Booking for special group events (Kickboxing/Zumba)",
      "Continuous progress audit & Monthly body composition scans",
      "10% Premium Membership Discount in our Wellness Bar",
      "Transferable membership benefits & 30-day suspension reserve"
    ],
    popular: false,
    accent: "lime"
  }
];

export const PT_PACKAGES: PersonalTrainingPackage[] = [
  {
    id: "pt-basic",
    name: "12-Session Core Transformation",
    price: "₹8,000",
    period: "12 Sessions",
    features: [
      "3 Sessions per week with personal coach of choice",
      "Fully customized hypertrophy or fat-loss program",
      "Caloric target specification & Weekly grocery adjustment",
      "Form audits on all compounds (Squat, Deadlift, Bench)",
      "Progressive overload tracking spreadsheet"
    ],
    accent: "orange"
  },
  {
    id: "pt-elite",
    name: "Elite 3-Month Championship Prep",
    price: "₹22,000",
    period: "36 Sessions",
    features: [
      "Premium priority booking for customized direct coaching",
      "Absolute posture correction and targeted bio-impedance feedback",
      "Flexible schedule with 24-hour advance adjustment window",
      "24/7 Trainer Chat access for immediate food substitute guidance",
      "Weekly metabolic adjustments & Direct hormone trend reporting"
    ],
    accent: "lime"
  }
];

export const TRANSFORMATION_STORIES: TransformationStory[] = [
  {
    id: "story-1",
    name: "Sandeep Gill",
    duration: "4 Months",
    lost: "14 kg",
    gained: "+4.2 kg Muscle",
    beforeImg: "https://images.unsplash.com/photo-1518310383802-640c2de311b2?auto=format&fit=crop&w=500&h=500&q=80",
    afterImg: "https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?auto=format&fit=crop&w=500&h=500&q=80",
    testimonial: "The structure and guidance Sandeep received at Body Balance Club changed everything. Biomechanically correcting his squat helped him drop fat while hitting a massive PR on lifting."
  },
  {
    id: "story-2",
    name: "Manpreet Dhillon",
    duration: "6 Months",
    lost: "19 kg",
    gained: "+3.5 kg Lean Mass",
    beforeImg: "https://images.unsplash.com/photo-1506150785431-743d89fc325b?auto=format&fit=crop&w=500&h=500&q=80",
    afterImg: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=500&h=500&q=80",
    testimonial: "From chronic back pain and slow metabolism to absolutely shreds. Under Gurpreet's watch, the structural core strengthening solved my posture and made me feel stronger than I did in my 20s."
  }
];
