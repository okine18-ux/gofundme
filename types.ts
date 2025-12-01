export interface Category {
  id: string;
  name: string;
  image: string;
  color: string;
  position: string; // Tailwind class for absolute positioning
  animationDelay: string;
  percentage: number; // For the progress ring
}

export interface Testimonial {
  id: number;
  name: string;
  role: string;
  text: string;
  image: string;
}

export interface FundraiserIdea {
  title: string;
  beneficiary: string;
  goal: string;
  details: string;
}
