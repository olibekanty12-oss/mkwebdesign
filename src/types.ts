export interface ServiceFeature {
  name: string;
}

export interface ServicePackage {
  title: string;
  price: string;
  features: string[];
  salesScript?: string;
  scriptTriggers?: string[];
  recommendedFor?: string;
  isPopular?: boolean;
  audioUrl?: string;
}

export interface ServiceCategory {
  id: string;
  title: string;
  description: string;
  image: string;
  packages: ServicePackage[];
}

export interface Project {
  id: number;
  title: string;
  category: string;
  image: string;
}

export interface Review {
  id: number;
  name: string;
  role: string;
  content: string;
  image: string;
  rating: number;
}

export interface NavLink {
  name: string;
  href: string;
}
