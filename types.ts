export interface Project {
  id: number;
  title: string;
  category: string;
  description: string;
  goal: number;
  raised: number;
  icon: string;
  pillar: string;
  image: string;
}

export interface Testimonial {
  id: number;
  quote: string;
  name: string;
  age: string;
  city: string;
}

export interface NavItem {
  label: string;
  targetId: string;
}