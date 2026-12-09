export interface PortfolioProfile {
  name: string;
  title: string;
  intro: string;
  email: string;
  phone: string;
  location: string;
  availability: string;
  github: string;
  linkedin: string;
  portfolioUrl: string;
  avatarSrc: string;
  resumeName: string;
  resumeDataUrl: string;
  emailEndpoint: string;
}

export interface PortfolioAbout {
  intro: string;
  objective: string;
  interests: string;
  goals: string;
}

export interface EducationItem {
  degree: string;
  school: string;
  location: string;
  year: string;
  score: string;
}

export interface InternshipItem {
  company: string;
  role: string;
  duration: string;
  tech: string[];
  description: string;
  responsibilities: string[];
  certificate: string;
}

export interface SkillItem {
  name: string;
  level: number;
}

export interface SkillCategory {
  category: string;
  items: SkillItem[];
}

export interface ProjectItem {
  title: string;
  image: string;
  description: string;
  tech: string[];
  features: string[];
  github: string;
  demo: string;
}

export interface AchievementItem {
  title: string;
  description: string;
  icon: 'award' | 'file-badge' | 'badge-check' | 'cpu';
  accent: 'primary' | 'secondary' | 'tertiary';
}

export interface PortfolioData {
  profile: PortfolioProfile;
  about: PortfolioAbout;
  education: EducationItem[];
  internships: InternshipItem[];
  skills: SkillCategory[];
  projects: ProjectItem[];
  achievements: AchievementItem[];
}

export type ManagerTab =
  | 'general'
  | 'about'
  | 'education'
  | 'internships'
  | 'skills'
  | 'projects';
