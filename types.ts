export interface Service {
  id: string;
  title: string;
  description: string;
  details?: string[];
  icon: string;
}

export interface Testimonial {
  id: number;
  text: string;
  author: string;
  rating: number;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface TeamMember {
  name: string;
  role: string;
  bio: string;
  image: string;
}

export interface GalleryItem {
  id: number;
  src: string;
  caption: string;
  category: string;
}