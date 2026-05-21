export interface Project {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  image: string;
  technologies: string[];
  github: string;
  live: string;
  category: 'AI' | 'Full-Stack' | 'ML' | 'IoT' | 'Web';
  featured: boolean;
  achievements?: string[];
}

export interface Skill {
  name: string;
  category: 'AI/ML' | 'Full-Stack' | 'Cloud/DevOps' | 'Tools';
  proficiency: number;
  icon?: string;
}

export interface Experience {
  id: string;
  title: string;
  company: string;
  period: string;
  description: string;
  achievements: string[];
  technologies: string[];
}

export interface Education {
  id: string;
  degree: string;
  institution: string;
  year: string;
  details: string;
  gpa?: string;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  date: string;
  category: 'Research' | 'Award' | 'Publication' | 'Conference';
  url?: string;
}

export interface Certification {
  id: string;
  title: string;
  issuer: string;
  date: string;
  credentialUrl: string;
}

export interface SocialLink {
  platform: string;
  url: string;
  icon: string;
}
