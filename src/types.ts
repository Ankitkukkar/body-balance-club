export interface Service {
  id: string;
  title: string;
  description: string;
  iconName: string; // Dynamic icon rendering via lucide-react key lookup
  tag: string;
}

export interface Trainer {
  id: string;
  name: string;
  role: string;
  experience: string;
  specialization: string[];
  certifications: string[];
  imageUrl: string;
  instagram: string;
  isCustomImage?: boolean;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: "workout" | "cardio" | "functional" | "spa";
  imageUrl: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  rating: number;
  text: string;
  tag: string;
}

export interface PricingPlan {
  id: string;
  name: string;
  price: string;
  period: string;
  subtitle: string;
  features: string[];
  popular: boolean;
  accent: "lime" | "orange";
}

export interface PersonalTrainingPackage {
  id: string;
  name: string;
  price: string;
  period: string;
  features: string[];
  accent: "lime" | "orange";
}

export interface TransformationStory {
  id: string;
  name: string;
  duration: string;
  lost: string;
  gained: string;
  beforeImg: string;
  afterImg: string;
  testimonial: string;
}
