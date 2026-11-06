export type Language = 'en' | 'ka';

export interface ExternalLinkItem {
  label: string;
  url: string;
}

export interface WorkExperience {
  id: string;
  title: string;
  date: string;
  company: string;
  jobInLinkText?: string;
  type: string;
  desc: string[];
  links?: ExternalLinkItem[];
}

export interface FeaturedProject {
  id: string;
  company: string;
  companyLink: string;
  desc: string[];
  status: string;
  domain: string;
  isDisabled?: boolean;
  image: string;
}

export interface Skill {
  category: string;
  text: string;
}

export interface EducationItem {
  institution: string;
  degree: string;
}

export interface LanguageItem {
  name: string;
  level: string;
  proficiency: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
}

export interface PortfolioData {
  profile: {
    name: string;
    position: string;
    bio: string;
  };
  workExperience: WorkExperience[];
  featuredProjects: FeaturedProject[];
  skills: Skill[];
  education: {
    title: string;
    items: EducationItem[];
  };
  languages: LanguageItem[];
}
