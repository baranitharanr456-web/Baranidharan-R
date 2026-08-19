export interface Project {
  id: string;
  title: string;
  subtitle: string;
  category: 'IoT & ML' | 'Full-Stack' | 'Embedded' | 'Web Apps';
  featured: boolean;
  problem: string;
  solution: string;
  technologies: string[];
  achievements: string[];
  githubUrl?: string;
  liveDemoUrl?: string;
  hasInteractiveDemo?: boolean;
  metrics: {
    label: string;
    value: string;
  }[];
  date: string;
}

export interface SkillCategory {
  title: string;
  icon: string;
  description: string;
  skills: {
    name: string;
    level: number; // 0-100
    category: string;
    experience: string;
    description: string;
    tags: string[];
  }[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  location: string;
  type: 'Internship' | 'Full-Time' | 'Academic Project';
  period: string;
  startDate: string;
  endDate: string;
  description: string[];
  technologies: string[];
  highlights: string[];
  certificateUrl?: string;
}

export interface EducationItem {
  id: string;
  degree: string;
  field: string;
  institution: string;
  location: string;
  period: string;
  score: string;
  scoreLabel: string;
  details: string[];
  keyCourses: string[];
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  issueDate: string;
  credentialId?: string;
  skills: string[];
  description: string;
  badgeType: 'National' | 'Industry' | 'Specialization';
}
